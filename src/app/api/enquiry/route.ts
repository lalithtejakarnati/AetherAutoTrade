import { NextRequest, NextResponse } from "next/server";
import {
  enquirySchema,
  normalizeEnquiryTypeForDatabase,
  type EnquiryInput,
  type EnquiryResponse,
} from "@/lib/validation/enquiry";
import {
  buildRateLimitKey,
  checkRateLimit,
  createRateLimitStore,
  getRateLimitConfig,
  MAX_CLIENT_IDENTIFIER_LENGTH,
  type RateLimitStore,
} from "@/lib/rate-limit";
import { createHmac } from "crypto";

type SubmissionAdapter = "EMAIL" | "WEBHOOK" | "DATABASE" | "LOG";

// Rate limiting uses a distributed store (Vercel KV / Upstash Redis REST) when
// configured, and falls back to a per-instance in-memory counter otherwise.
// The store is created once per server instance so the counter survives across
// requests handled by the same instance.
// DEMO LIMITATION: when KV is not configured the in-memory counter is per
// server instance only — limits are not shared across instances and reset on
// restart. This is acceptable for the demonstration; production deployments
// must set KV_REST_API_URL and KV_REST_API_TOKEN (see lib/rate-limit.ts).
const rateLimitStore: RateLimitStore = createRateLimitStore();
const rateLimitConfig = getRateLimitConfig();

function getClientIp(request: NextRequest): string {
  // Precedence is platform-trusted headers first. `x-forwarded-for` is
  // client-controllable and is only consulted when no trusted proxy header is
  // present, so a spoofed value cannot outrank the platform's own header.
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    return vercelForwarded.split(",")[0].trim().slice(0, MAX_CLIENT_IDENTIFIER_LENGTH);
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim().slice(0, MAX_CLIENT_IDENTIFIER_LENGTH);
  }

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim().slice(0, MAX_CLIENT_IDENTIFIER_LENGTH);
  }

  // No proxy header at all (direct development request): fall back to a coarse
  // client fingerprint so distinct clients do not share a single bucket.
  const ua = request.headers.get("user-agent") || "";
  const al = request.headers.get("accept-language") || "";
  return `fallback-${Buffer.from(ua + al).toString("base64").slice(0, 16)}`;
}

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function generateReference(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `AETHER-${timestamp}-${random}`;
}

async function submitViaEmail(data: EnquiryInput, reference: string): Promise<void> {
  const emailTo = process.env.ENQUIRY_EMAIL_TO;
  const emailFrom = process.env.ENQUIRY_EMAIL_FROM;

  if (!emailTo || !emailFrom) {
    throw new Error("Email adapter requires ENQUIRY_EMAIL_TO and ENQUIRY_EMAIL_FROM environment variables");
  }

  // Escape all user-provided content to prevent XSS
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = data.phone ? escapeHtml(data.phone) : "Not provided";
  const safeCountry = escapeHtml(data.country);
  const safeVehicleDetails = data.vehicleDetails ? escapeHtml(data.vehicleDetails) : "Not provided";
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br>");
  const safeEnquiryType = escapeHtml(data.enquiryType.charAt(0).toUpperCase() + data.enquiryType.slice(1));
  const safeReference = escapeHtml(reference);
  const safeSubmittedAt = escapeHtml(new Date().toISOString());

  const emailConfig = {
    to: emailTo,
    from: emailFrom,
    subject: `New Vehicle Enquiry: ${safeReference}`,
    html: `
      <h2>New Vehicle Enquiry - ${safeReference}</h2>
      <p><strong>Submitted:</strong> ${safeSubmittedAt}</p>
      <p><strong>Type:</strong> ${safeEnquiryType}</p>
      <hr>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Phone:</strong> ${safePhone}</p>
      <p><strong>Country:</strong> ${safeCountry}</p>
      <p><strong>Vehicle Details:</strong> ${safeVehicleDetails}</p>
      <p><strong>Message:</strong></p>
      <p>${safeMessage}</p>
    `,
  };

  if (process.env.EMAIL_API_URL && process.env.EMAIL_API_KEY) {
    const response = await fetch(process.env.EMAIL_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.EMAIL_API_KEY}`,
      },
      body: JSON.stringify(emailConfig),
    });

    if (!response.ok) {
      throw new Error(`Email submission failed: ${response.statusText}`);
    }
  } else {
    throw new Error("EMAIL adapter requires EMAIL_API_URL and EMAIL_API_KEY environment variables");
  }
}

async function submitViaWebhook(data: EnquiryInput, reference: string): Promise<void> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const webhookSecret = process.env.ENQUIRY_WEBHOOK_SECRET;

  if (!webhookUrl) {
    throw new Error("WEBHOOK adapter requires ENQUIRY_WEBHOOK_URL environment variable");
  }

  const payload = {
    reference,
    submittedAt: new Date().toISOString(),
    enquiry: data,
  };

  const payloadString = JSON.stringify(payload);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (webhookSecret) {
    // Generate HMAC-SHA256 signature for payload verification
    const signature = createHmac("sha256", webhookSecret).update(payloadString).digest("hex");
    headers["X-Webhook-Signature"] = signature;
    headers["X-Webhook-Timestamp"] = Math.floor(Date.now() / 1000).toString();
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers,
    body: payloadString,
  });

  if (!response.ok) {
    throw new Error(`Webhook submission failed: ${response.statusText}`);
  }
}

async function submitViaDatabase(data: EnquiryInput, reference: string): Promise<void> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("DATABASE adapter requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables");
  }

  const { createClient } = await import("@supabase/supabase-js");
  const supabase = createClient(supabaseUrl, supabaseKey);

  const { error } = await supabase.from("enquiries").insert({
    reference,
    name: data.name,
    email: data.email,
    phone: data.phone || null,
    country: data.country,
    // The documented schema restricts enquiry_type to
    // ('import','export','general'); the API's more specific "vehicle" and
    // "custom" types are collapsed to "general" for this insert only.
    enquiry_type: normalizeEnquiryTypeForDatabase(data.enquiryType),
    vehicle_details: data.vehicleDetails || null,
    message: data.message,
    status: "new",
    // The documented column is `submitted_at` (TIMESTAMPTZ DEFAULT NOW());
    // `created_at` does not exist in the schema.
    submitted_at: new Date().toISOString(),
  });

  if (error) {
    throw new Error(`Database insertion failed: ${error.message}`);
  }
}

async function submitViaLog(data: EnquiryInput, reference: string): Promise<void> {
  // Structured log output for production log aggregation - PII redacted
  const logEntry = {
    level: "info",
    source: "enquiry-api",
    reference,
    enquiryType: data.enquiryType,
    country: data.country,
    submittedAt: new Date().toISOString(),
    // PII fields redacted for security
    hasName: !!data.name,
    hasPhone: !!data.phone,
    hasVehicleDetails: !!data.vehicleDetails,
    messageLength: data.message.length,
  };
  // In production, this would be sent to a log aggregation service (e.g., Datadog, Logtail, Axiom)
  // For now, write structured JSON to stdout
  process.stdout.write(JSON.stringify(logEntry) + "\n");
}

const KNOWN_ADAPTERS: readonly SubmissionAdapter[] = ["EMAIL", "WEBHOOK", "DATABASE", "LOG"];

/**
 * Parses ENQUIRY_ADAPTERS into a de-duplicated list of known adapters.
 * Tokens are trimmed and upper-cased; unknown or empty tokens are ignored.
 * When nothing valid remains, defaults to ["LOG"] so the demo never silently
 * drops an enquiry — LOG records a PII-redacted line to the server log only.
 */
function parseConfiguredAdapters(raw: string | undefined): SubmissionAdapter[] {
  if (!raw) {
    return ["LOG"];
  }
  const parsed = raw
    .split(",")
    .map((token) => token.trim().toUpperCase())
    .filter((token): token is SubmissionAdapter =>
      (KNOWN_ADAPTERS as readonly string[]).includes(token),
    );
  const unique = [...new Set(parsed)];
  return unique.length > 0 ? unique : ["LOG"];
}

/**
 * Runs the configured adapters and returns the names of those that actually
 * succeeded. Throws only when every configured adapter failed. The returned
 * list lets the caller report truthfully what happened (in particular, the
 * UI must not claim email delivery when only LOG succeeded).
 */
async function submitEnquiry(
  data: EnquiryInput,
  reference: string,
): Promise<{ succeededAdapters: SubmissionAdapter[] }> {
  const adapters = parseConfiguredAdapters(process.env.ENQUIRY_ADAPTERS);

  const runAdapter = (adapter: SubmissionAdapter): Promise<void> => {
    switch (adapter) {
      case "EMAIL":
        return submitViaEmail(data, reference);
      case "WEBHOOK":
        return submitViaWebhook(data, reference);
      case "DATABASE":
        return submitViaDatabase(data, reference);
      case "LOG":
        return submitViaLog(data, reference);
    }
  };

  const results = await Promise.allSettled(adapters.map(runAdapter));

  const succeededAdapters: SubmissionAdapter[] = [];
  const failures: string[] = [];
  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      succeededAdapters.push(adapters[index]);
    } else {
      failures.push(result.reason?.message || "Unknown error");
    }
  });

  if (succeededAdapters.length === 0) {
    throw new Error(`All submission adapters failed: ${failures.join("; ")}`);
  }

  if (failures.length > 0) {
    console.warn(
      `[Enquiry API] Some adapters failed (but ${succeededAdapters.length} succeeded): ${failures.join("; ")}`,
    );
  }

  return { succeededAdapters };
}

async function handlePost(request: NextRequest): Promise<NextResponse<EnquiryResponse>> {
  try {
    const body: unknown = await request.json();

    // Honeypot: a filled `website` field means an automated submitter, since
    // the field is never shown to humans. Reject without recording anything
    // and without revealing which check failed.
    if (
      body !== null &&
      typeof body === "object" &&
      "website" in body &&
      typeof (body as { website?: unknown }).website === "string" &&
      ((body as { website: string }).website.trim() !== "")
    ) {
      return NextResponse.json(
        { success: false, error: "Submission could not be processed. Please try again." },
        { status: 400 },
      );
    }

    const validationResult = enquirySchema.safeParse(body);

    if (!validationResult.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of validationResult.error.issues) {
        const key = issue.path.join(".");
        if (key && !(key in fieldErrors)) {
          fieldErrors[key] = issue.message;
        }
      }
      const errors = validationResult.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ");
      return NextResponse.json(
        {
          success: false,
          error: `Validation failed: ${errors}`,
          fieldErrors,
        },
        { status: 400 },
      );
    }

    // Rate limiting is applied after validation so that honest mistakes
    // (fixable form errors) don't burn a client's quota, while valid
    // submissions are still capped. See the store comment above for the
    // per-instance in-memory limitation of the demo configuration.
    const ip = getClientIp(request);
    const rateLimit = await checkRateLimit(
      rateLimitStore,
      rateLimitConfig,
      buildRateLimitKey("submit", ip),
    );

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Rate limit exceeded. Try again in ${rateLimit.retryAfterSeconds} seconds.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfterSeconds),
            "X-RateLimit-Limit": String(rateLimitConfig.maxRequests),
            "X-RateLimit-Remaining": String(rateLimit.remaining),
            "X-RateLimit-Reset": String(rateLimit.resetAt),
          },
        },
      );
    }

    const data = validationResult.data;
    const reference = generateReference();
    const submittedAt = new Date().toISOString();

    const { succeededAdapters } = await submitEnquiry(data, reference);

    // Truthful delivery reporting: `recordedOnly` is true when the only
    // adapter that succeeded was LOG (server-log record for the demo — the
    // enquiry was NOT emailed or stored). Client copy must branch on this.
    const recordedOnly =
      succeededAdapters.length === 1 && succeededAdapters[0] === "LOG";

    return NextResponse.json({
      success: true,
      data: {
        reference,
        submittedAt,
        adapters: succeededAdapters,
        recordedOnly,
      },
    });
  } catch (error) {
    const errorLog = {
      level: "error",
      source: "enquiry-api",
      error: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
    };
    process.stderr.write(JSON.stringify(errorLog) + "\n");

    if (error instanceof SyntaxError) {
      return NextResponse.json({ success: false, error: "Invalid JSON body" }, { status: 400 });
    }

    // Never return raw error messages to clients: adapter failures mention
    // environment variable names and upstream provider details. The detail
    // above stays in the server log only.
    return NextResponse.json(
      {
        success: false,
        error:
          "We couldn't record your enquiry right now. Please try again later, or use another contact method on this page.",
      },
      { status: 500 },
    );
  }
}

/**
 * CORS for the static GitHub Pages build: Pages cannot run this route, so
 * the Pages-hosted form posts cross-origin to the Vercel deployment. Only
 * the exact Pages origin is allowed; validation, honeypot and rate
 * limiting in handlePost still apply unchanged.
 */
const PAGES_CORS_ORIGIN = "https://lalithtejakarnati.github.io";

function corsHeaders(request: NextRequest): Record<string, string> {
  if (request.headers.get("origin") !== PAGES_CORS_ORIGIN) return {};
  return {
    "Access-Control-Allow-Origin": PAGES_CORS_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

export async function OPTIONS(request: NextRequest): Promise<NextResponse> {
  return new NextResponse(null, { status: 204, headers: corsHeaders(request) });
}

export async function POST(request: NextRequest): Promise<NextResponse<EnquiryResponse>> {
  const response = await handlePost(request);
  for (const [key, value] of Object.entries(corsHeaders(request))) {
    response.headers.set(key, value);
  }
  return response;
}

export async function GET(): Promise<NextResponse<EnquiryResponse>> {
  return NextResponse.json(
    { success: false, error: "Method not allowed. Use POST to submit enquiries." },
    { status: 405 }
  );
}