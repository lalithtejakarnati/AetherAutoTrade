import { NextRequest, NextResponse } from "next/server";
import { enquirySchema, type EnquiryInput, type EnquiryResponse } from "@/lib/validation/enquiry";

type SubmissionAdapter = "EMAIL" | "WEBHOOK" | "DATABASE" | "LOG";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_CLEANUP_INTERVAL_MS = 10 * 60 * 1000;

if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [ip, entry] of rateLimitStore.entries()) {
      if (now > entry.resetAt) {
        rateLimitStore.delete(ip);
      }
    }
  }, RATE_LIMIT_CLEANUP_INTERVAL_MS);
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const ips = forwarded.split(",").map((ip) => ip.trim());
    return ips[0];
  }
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    return vercelForwarded.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }
  const ua = request.headers.get("user-agent") || "";
  const al = request.headers.get("accept-language") || "";
  return `fallback-${Buffer.from(ua + al).toString("base64").slice(0, 16)}`;
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    return { allowed: false, retryAfter };
  }

  rateLimitStore.set(ip, { count: entry.count + 1, resetAt: entry.resetAt });
  return { allowed: true };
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

  const emailConfig = {
    to: emailTo,
    from: emailFrom,
    subject: `New Vehicle Enquiry: ${reference}`,
    html: `
      <h2>New Vehicle Enquiry - ${reference}</h2>
      <p><strong>Submitted:</strong> ${new Date().toISOString()}</p>
      <p><strong>Type:</strong> ${data.enquiryType.charAt(0).toUpperCase() + data.enquiryType.slice(1)}</p>
      <hr>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
      <p><strong>Country:</strong> ${data.country}</p>
      <p><strong>Vehicle Details:</strong> ${data.vehicleDetails || "Not provided"}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, "<br>")}</p>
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

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (webhookSecret) {
    headers["X-Webhook-Signature"] = webhookSecret;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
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
    enquiry_type: data.enquiryType,
    vehicle_details: data.vehicleDetails || null,
    message: data.message,
    status: "new",
    created_at: new Date().toISOString(),
  });

  if (error) {
    throw new Error(`Database insertion failed: ${error.message}`);
  }
}

async function submitViaLog(data: EnquiryInput, reference: string): Promise<void> {
  // Structured log output for production log aggregation
  const logEntry = {
    level: "info",
    source: "enquiry-api",
    reference,
    enquiryType: data.enquiryType,
    name: data.name,
    email: data.email,
    country: data.country,
    submittedAt: new Date().toISOString(),
  };
  // In production, this would be sent to a log aggregation service (e.g., Datadog, Logtail, Axiom)
  // For now, write structured JSON to stdout
  process.stdout.write(JSON.stringify(logEntry) + "\n");
}

async function submitEnquiry(data: EnquiryInput, reference: string): Promise<void> {
  const adapters: SubmissionAdapter[] = (process.env.ENQUIRY_ADAPTERS?.split(",") as SubmissionAdapter[]) || ["LOG"];

  const results = await Promise.allSettled(
    adapters.map((adapter) => {
      switch (adapter) {
        case "EMAIL":
          return submitViaEmail(data, reference);
        case "WEBHOOK":
          return submitViaWebhook(data, reference);
        case "DATABASE":
          return submitViaDatabase(data, reference);
        case "LOG":
        default:
          return submitViaLog(data, reference);
      }
    })
  );

  const failures = results.filter((r) => r.status === "rejected");
  if (failures.length > 0) {
    const errors = failures.map((f) => (f as PromiseRejectedResult).reason?.message || "Unknown error").join("; ");
    throw new Error(`Submission partially failed: ${errors}`);
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<EnquiryResponse>> {
  try {
    const ip = getClientIp(request);
    const rateLimit = checkRateLimit(ip);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: `Rate limit exceeded. Try again in ${rateLimit.retryAfter} seconds.` },
        { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter || 3600) } }
      );
    }

    const body = await request.json();

    const validationResult = enquirySchema.safeParse(body);

    if (!validationResult.success) {
      const errors = validationResult.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ");
      return NextResponse.json(
        { success: false, error: `Validation failed: ${errors}` },
        { status: 400 }
      );
    }

    const data = validationResult.data;
    const reference = generateReference();

    await submitEnquiry(data, reference);

    return NextResponse.json({
      success: true,
      data: {
        reference,
        submittedAt: new Date().toISOString(),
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

    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse<EnquiryResponse>> {
  return NextResponse.json(
    { success: false, error: "Method not allowed. Use POST to submit enquiries." },
    { status: 405 }
  );
}