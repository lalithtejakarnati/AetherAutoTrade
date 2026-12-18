import { describe, expect, it } from "vitest";
import {
  buildContentSecurityPolicy,
  generateNonce,
  NONCE_REQUEST_HEADER,
} from "@/lib/security/csp";

function directive(policy: string, name: string): string {
  const found = policy
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name} `));
  if (!found) {
    throw new Error(`directive not found: ${name}`);
  }
  return found;
}

describe("generateNonce", () => {
  it("returns a base64 nonce of at least 16 bytes", () => {
    const nonce = generateNonce();
    expect(nonce).toMatch(/^[A-Za-z0-9+/]+={0,2}$/);
    expect(atob(nonce).length).toBeGreaterThanOrEqual(16);
  });

  it("returns different nonces on consecutive calls", () => {
    expect(generateNonce()).not.toBe(generateNonce());
  });

  it("uses the request header name Next.js reads for nonces", () => {
    expect(NONCE_REQUEST_HEADER).toBe("x-nonce");
  });
});

describe("buildContentSecurityPolicy (production)", () => {
  const policy = buildContentSecurityPolicy("testnonce123", true);

  it("embeds the given nonce in script-src", () => {
    expect(directive(policy, "script-src")).toContain("'nonce-testnonce123'");
  });

  it("does not contain the literal static placeholder", () => {
    expect(policy).not.toContain("{nonce}");
  });

  it("does not allow unsafe-eval or unsafe-inline for scripts", () => {
    const scriptSrc = directive(policy, "script-src");
    expect(scriptSrc).not.toContain("'unsafe-eval'");
    expect(scriptSrc).not.toContain("'unsafe-inline'");
  });

  it("keeps framing and object embedding locked down", () => {
    expect(directive(policy, "frame-ancestors")).toBe("frame-ancestors 'none'");
    expect(directive(policy, "object-src")).toBe("object-src 'none'");
    expect(directive(policy, "frame-src")).toBe("frame-src 'none'");
  });

  it("includes upgrade-insecure-requests in production", () => {
    expect(policy).toContain("upgrade-insecure-requests");
  });
});

describe("buildContentSecurityPolicy (development)", () => {
  const policy = buildContentSecurityPolicy("testnonce123", false);

  it("allows unsafe-eval for the dev server only", () => {
    expect(directive(policy, "script-src")).toContain("'unsafe-eval'");
  });

  it("allows websocket connections for HMR", () => {
    expect(directive(policy, "connect-src")).toContain("ws:");
  });

  it("does not force HTTPS upgrades on localhost", () => {
    expect(policy).not.toContain("upgrade-insecure-requests");
  });
});
