/**
 * Rate limiting for the enquiry API.
 *
 * Design notes
 * ------------
 * - The window is fixed, not sliding: the counter's expiry is set when the
 *   counter is created and is not extended by further requests inside the
 *   window. A sliding window would let a client that keeps retrying stay
 *   blocked indefinitely.
 * - The distributed store (Vercel KV / Upstash Redis REST) is used when
 *   configured. No SDK is required: one pipelined HTTP request per check.
 * - When KV is configured but the call fails, the limiter fails OPEN and logs
 *   the error. Rejecting every legitimate enquiry because a counter backend
 *   is unavailable would lose business; the failure is loud in the logs.
 * - When KV is NOT configured in production, the limiter falls back to a
 *   per-instance in-memory counter and logs a CRITICAL error. This is a
 *   deployment requirement, not a code defect: distributed limiting is not
 *   operational until the KV variables are set.
 * - The rate limit key contains a client address and a coarse purpose label
 *   only. No name, email, message or other enquiry content is written to the
 *   shared store.
 */

export const DEFAULT_RATE_LIMIT_MAX = 5;
export const DEFAULT_RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

const MIN_RATE_LIMIT_MAX = 1;
const MIN_RATE_LIMIT_WINDOW_MS = 1000;

/** Longest client identifier accepted from a proxy header. */
export const MAX_CLIENT_IDENTIFIER_LENGTH = 64;

export interface RateLimitConfig {
  /** Maximum number of requests allowed per window. */
  maxRequests: number;
  /** Length of the window in milliseconds. */
  windowMs: number;
}

export interface RateLimitIncrement {
  /** Number of requests recorded in the current window, including this one. */
  count: number;
  /** Epoch milliseconds at which the current window ends. */
  resetAt: number;
}

export interface RateLimitStore {
  readonly kind: "memory" | "kv";
  /** Records a request and returns the running count for the current window. */
  increment(key: string, windowMs: number): Promise<RateLimitIncrement>;
}

export interface RateLimitResult {
  allowed: boolean;
  /** Configured limit, echoed for response headers. */
  limit: number;
  /** Requests remaining in the current window. */
  remaining: number;
  /** Epoch milliseconds at which the current window ends. */
  resetAt: number;
  /** Whole seconds the caller should wait. 0 when the request is allowed. */
  retryAfterSeconds: number;
  /** Where the decision came from. "bypassed" means the store failed and we failed open. */
  source: "memory" | "kv" | "bypassed";
}

export interface RateLimitLogger {
  error(message: string, detail?: unknown): void;
}

function clampInteger(raw: string | undefined, fallback: number, minimum: number): number {
  if (raw === undefined || raw.trim() === "") {
    return fallback;
  }
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed)) {
    return fallback;
  }
  return Math.max(minimum, parsed);
}

/** Reads the documented rate limit configuration from the environment. */
export function getRateLimitConfig(env: NodeJS.ProcessEnv = process.env): RateLimitConfig {
  return {
    maxRequests: clampInteger(env.ENQUIRY_RATE_LIMIT_MAX, DEFAULT_RATE_LIMIT_MAX, MIN_RATE_LIMIT_MAX),
    windowMs: clampInteger(
      env.ENQUIRY_RATE_LIMIT_WINDOW_MS,
      DEFAULT_RATE_LIMIT_WINDOW_MS,
      MIN_RATE_LIMIT_WINDOW_MS
    ),
  };
}

interface MemoryEntry {
  count: number;
  resetAt: number;
}

/**
 * Per-instance counter. State lives in this module instance only, so it is
 * not shared across serverless functions.
 */
export class InMemoryRateLimitStore implements RateLimitStore {
  readonly kind = "memory" as const;

  private readonly entries = new Map<string, MemoryEntry>();

  async increment(key: string, windowMs: number): Promise<RateLimitIncrement> {
    const now = Date.now();
    const existing = this.entries.get(key);

    if (!existing || existing.resetAt <= now) {
      const entry: MemoryEntry = { count: 1, resetAt: now + windowMs };
      this.entries.set(key, entry);
      return { count: entry.count, resetAt: entry.resetAt };
    }

    const entry: MemoryEntry = { count: existing.count + 1, resetAt: existing.resetAt };
    this.entries.set(key, entry);
    return { count: entry.count, resetAt: entry.resetAt };
  }
}

interface KvPipelineEntry {
  result?: unknown;
  error?: string;
}

/**
 * Distributed counter backed by the Vercel KV / Upstash Redis REST API.
 * No SDK dependency: a single pipelined HTTP request per check.
 */
export class KvRestRateLimitStore implements RateLimitStore {
  readonly kind = "kv" as const;

  private readonly baseUrl: string;
  private readonly token: string;

  constructor(url: string, token: string) {
    this.baseUrl = url.replace(/\/+$/, "");
    this.token = token;
  }

  async increment(key: string, windowMs: number): Promise<RateLimitIncrement> {
    const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000));

    // SET ... NX creates the counter with its expiry only when the key is
    // absent, so the window is not extended by requests inside it.
    const response = await fetch(`${this.baseUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["SET", key, "0", "EX", windowSeconds, "NX"],
        ["INCR", key],
        ["PTTL", key],
      ]),
    });

    if (!response.ok) {
      throw new Error(`Rate limit store responded with HTTP ${response.status}`);
    }

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      throw new Error("Rate limit store returned an unexpected response body");
    }

    const increment = payload[1] as KvPipelineEntry | undefined;
    if (!increment || increment.error) {
      throw new Error(`Rate limit store increment failed: ${increment?.error ?? "malformed response"}`);
    }

    const count = Number(increment.result);
    if (!Number.isFinite(count)) {
      throw new Error("Rate limit store returned a non-numeric counter");
    }

    const ttl = payload[2] as KvPipelineEntry | undefined;
    let ttlMs = Number(ttl?.result);
    if (!Number.isFinite(ttlMs) || ttlMs < 0) {
      // The counter exists without an expiry (or PTTL was unavailable):
      // repair the window so the counter cannot stay blocked forever.
      await this.expire(key, windowSeconds);
      ttlMs = windowSeconds * 1000;
    }

    return { count, resetAt: Date.now() + ttlMs };
  }

  private async expire(key: string, seconds: number): Promise<void> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["EXPIRE", key, seconds]),
    });

    if (!response.ok) {
      throw new Error(`Rate limit store expiry failed with HTTP ${response.status}`);
    }
  }
}

/**
 * Selects the rate limit store.
 *
 * Distributed store when both KV variables are present, otherwise an
 * in-memory per-instance store. In production the fallback is logged as
 * CRITICAL because distributed limiting is a production requirement.
 */
export function createRateLimitStore(
  env: NodeJS.ProcessEnv = process.env,
  logger: RateLimitLogger = console
): RateLimitStore {
  const url = env.KV_REST_API_URL?.trim();
  const token = env.KV_REST_API_TOKEN?.trim();

  if (url && token) {
    return new KvRestRateLimitStore(url, token);
  }

  if (env.NODE_ENV === "production") {
    logger.error(
      "[Rate Limiter] CRITICAL: distributed rate limiting is not configured. " +
        "Set KV_REST_API_URL and KV_REST_API_TOKEN. Falling back to a per-instance " +
        "in-memory limit, which is not shared across instances."
    );
  }

  return new InMemoryRateLimitStore();
}

/**
 * Applies the rate limit for a key.
 *
 * Fails open when the store errors: the enquiry is accepted and the error is
 * logged, because rejecting every request during a counter outage would block
 * legitimate customers.
 */
export async function checkRateLimit(
  store: RateLimitStore,
  config: RateLimitConfig,
  key: string,
  logger: RateLimitLogger = console
): Promise<RateLimitResult> {
  try {
    const { count, resetAt } = await store.increment(key, config.windowMs);
    const allowed = count <= config.maxRequests;

    return {
      allowed,
      limit: config.maxRequests,
      remaining: Math.max(0, config.maxRequests - count),
      resetAt,
      retryAfterSeconds: allowed ? 0 : Math.max(1, Math.ceil((resetAt - Date.now()) / 1000)),
      source: store.kind,
    };
  } catch (error) {
    logger.error("[Rate Limiter] store check failed; failing open", error);
    const now = Date.now();
    return {
      allowed: true,
      limit: config.maxRequests,
      remaining: config.maxRequests,
      resetAt: now + config.windowMs,
      retryAfterSeconds: 0,
      source: "bypassed",
    };
  }
}

/**
 * Builds the rate limit key for a request.
 *
 * Contains the client identifier and a coarse purpose label only. No name,
 * email, message or other enquiry content is written to the shared store.
 */
export function buildRateLimitKey(purpose: string, clientIdentifier: string): string {
  const sanitized = clientIdentifier
    .replace(/[^a-zA-Z0-9._:-]/g, "_")
    .slice(0, MAX_CLIENT_IDENTIFIER_LENGTH);
  return `enquiry:${purpose}:${sanitized}`;
}
