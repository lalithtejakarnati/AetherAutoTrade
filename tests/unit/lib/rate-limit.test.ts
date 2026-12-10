import { describe, it, expect, vi, afterEach } from "vitest";
import {
  InMemoryRateLimitStore,
  KvRestRateLimitStore,
  buildRateLimitKey,
  checkRateLimit,
  createRateLimitStore,
  getRateLimitConfig,
  MAX_CLIENT_IDENTIFIER_LENGTH,
  type RateLimitStore,
} from "@/lib/rate-limit";

const silentLogger = { error: vi.fn() };

function memoryStore(): InMemoryRateLimitStore {
  return new InMemoryRateLimitStore();
}

describe("getRateLimitConfig", () => {
  it("returns defaults when env vars are absent", () => {
    const config = getRateLimitConfig({ NODE_ENV: "test" });
    expect(config.maxRequests).toBe(5);
    expect(config.windowMs).toBe(60 * 60 * 1000);
  });

  it("parses valid overrides", () => {
    const config = getRateLimitConfig({
      NODE_ENV: "test",
      ENQUIRY_RATE_LIMIT_MAX: "10",
      ENQUIRY_RATE_LIMIT_WINDOW_MS: "60000",
    });
    expect(config.maxRequests).toBe(10);
    expect(config.windowMs).toBe(60000);
  });

  it("clamps below-minimum values and falls back on garbage", () => {
    expect(getRateLimitConfig({ NODE_ENV: "test", ENQUIRY_RATE_LIMIT_MAX: "0" }).maxRequests).toBe(1);
    expect(getRateLimitConfig({ NODE_ENV: "test", ENQUIRY_RATE_LIMIT_WINDOW_MS: "5" }).windowMs).toBe(1000);
    expect(getRateLimitConfig({ NODE_ENV: "test", ENQUIRY_RATE_LIMIT_MAX: "abc" }).maxRequests).toBe(5);
    expect(getRateLimitConfig({ NODE_ENV: "test", ENQUIRY_RATE_LIMIT_MAX: "  " }).maxRequests).toBe(5);
  });
});

describe("buildRateLimitKey", () => {
  it("sanitizes unsafe characters and scopes by purpose", () => {
    expect(buildRateLimitKey("submit", "203.0.113.1")).toBe("enquiry:submit:203.0.113.1");
    expect(buildRateLimitKey("submit", "a/b c?d=e")).toBe("enquiry:submit:a_b_c_d_e");
  });

  it("truncates the client identifier to the maximum length", () => {
    const long = "x".repeat(200);
    const key = buildRateLimitKey("submit", long);
    expect(key).toBe(`enquiry:submit:${"x".repeat(MAX_CLIENT_IDENTIFIER_LENGTH)}`);
  });
});

describe("InMemoryRateLimitStore via checkRateLimit", () => {
  it("allows up to the limit and then denies with retry-after", async () => {
    const store = memoryStore();
    const config = { maxRequests: 2, windowMs: 60_000 };
    const key = buildRateLimitKey("submit", "198.51.100.7");

    const first = await checkRateLimit(store, config, key, silentLogger);
    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(1);
    expect(first.source).toBe("memory");
    expect(first.retryAfterSeconds).toBe(0);

    const second = await checkRateLimit(store, config, key, silentLogger);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);

    const third = await checkRateLimit(store, config, key, silentLogger);
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);
    expect(third.retryAfterSeconds).toBeGreaterThan(0);
    expect(third.resetAt).toBe(first.resetAt);
  });

  it("keeps separate counters per key (concurrent clients do not share)", async () => {
    const store = memoryStore();
    const config = { maxRequests: 1, windowMs: 60_000 };
    const [a, b] = await Promise.all([
      checkRateLimit(store, config, buildRateLimitKey("submit", "10.0.0.1"), silentLogger),
      checkRateLimit(store, config, buildRateLimitKey("submit", "10.0.0.2"), silentLogger),
    ]);
    expect(a.allowed).toBe(true);
    expect(b.allowed).toBe(true);
  });

  it("starts a fresh window after expiry", async () => {
    vi.useFakeTimers();
    try {
      const store = memoryStore();
      const config = { maxRequests: 1, windowMs: 1000 };
      const key = buildRateLimitKey("submit", "10.0.0.9");
      const first = await checkRateLimit(store, config, key, silentLogger);
      const second = await checkRateLimit(store, config, key, silentLogger);
      expect(first.allowed).toBe(true);
      expect(second.allowed).toBe(false);
      vi.setSystemTime(Date.now() + 1001);
      const third = await checkRateLimit(store, config, key, silentLogger);
      expect(third.allowed).toBe(true);
      expect(third.remaining).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("checkRateLimit failure handling (fail-open, loud)", () => {
  it("allows the request and logs when the store throws", async () => {
    const failingStore: RateLimitStore = {
      kind: "kv",
      increment: vi.fn().mockRejectedValue(new Error("store down")),
    };
    const logger = { error: vi.fn() };
    const result = await checkRateLimit(
      failingStore,
      { maxRequests: 5, windowMs: 60_000 },
      "enquiry:submit:203.0.113.9",
      logger
    );
    expect(result.allowed).toBe(true);
    expect(result.source).toBe("bypassed");
    expect(logger.error).toHaveBeenCalledTimes(1);
  });
});

describe("createRateLimitStore", () => {
  it("selects the KV store when both variables are present", () => {
    const store = createRateLimitStore(
      { KV_REST_API_URL: "https://kv.example.com", KV_REST_API_TOKEN: "tok", NODE_ENV: "production" },
      { error: vi.fn() }
    );
    expect(store.kind).toBe("kv");
  });

  it("falls back to memory with a CRITICAL log in production", () => {
    const logger = { error: vi.fn() };
    const store = createRateLimitStore({ NODE_ENV: "production" }, logger);
    expect(store.kind).toBe("memory");
    expect(logger.error).toHaveBeenCalledWith(expect.stringContaining("CRITICAL"));
  });

  it("falls back to memory silently outside production", () => {
    const logger = { error: vi.fn() };
    const store = createRateLimitStore({ NODE_ENV: "development" }, logger);
    expect(store.kind).toBe("memory");
    expect(logger.error).not.toHaveBeenCalled();
  });
});

describe("KvRestRateLimitStore (stubbed fetch, no network)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("increments via one pipelined request and derives resetAt from PTTL", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ result: "OK" }, { result: 3 }, { result: 45000 }],
    });
    vi.stubGlobal("fetch", fetchMock);
    const store = new KvRestRateLimitStore("https://kv.example.com/", "tok");
    const before = Date.now();
    const result = await store.increment("enquiry:submit:1.2.3.4", 60_000);
    expect(result.count).toBe(3);
    expect(result.resetAt).toBeGreaterThanOrEqual(before + 45000);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = JSON.parse(String(fetchMock.mock.calls[0][1].body));
    expect(body[0]).toEqual(["SET", "enquiry:submit:1.2.3.4", "0", "EX", 60, "NX"]);
    expect(body[1]).toEqual(["INCR", "enquiry:submit:1.2.3.4"]);
  });

  it("repairs a missing TTL via EXPIRE", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ result: "OK" }, { result: 1 }, { result: -1 }],
      })
      .mockResolvedValueOnce({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const store = new KvRestRateLimitStore("https://kv.example.com", "tok");
    const result = await store.increment("k", 30_000);
    expect(result.count).toBe(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("throws on a non-OK HTTP response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    const store = new KvRestRateLimitStore("https://kv.example.com", "tok");
    await expect(store.increment("k", 1000)).rejects.toThrow(/HTTP 503/);
  });
});
