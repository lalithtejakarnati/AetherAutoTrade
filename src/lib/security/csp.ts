/**
 * Content Security Policy construction.
 *
 * The nonce must be generated per request at runtime (proxy/middleware), propagated
 * to the Next.js rendering request via the `x-nonce` request header, and set
 * on the response `Content-Security-Policy` header. A static config file
 * (e.g. vercel.json headers) cannot interpolate a per-request nonce, so CSP
 * must never be served from static configuration.
 */

export const NONCE_REQUEST_HEADER = "x-nonce";

const NONCE_BYTE_LENGTH = 16;

/** Generates a cryptographically secure, base64-encoded nonce. Edge-runtime safe (no Buffer). */
export function generateNonce(): string {
  const bytes = new Uint8Array(NONCE_BYTE_LENGTH);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

/**
 * Builds the Content-Security-Policy header value for a request.
 *
 * - Production: scripts allowed only from 'self' with the per-request nonce.
 *   No 'unsafe-eval' or 'unsafe-inline' for scripts.
 * - Development: 'unsafe-eval' and a ws: connect source are required by the
 *   Next.js dev server (HMR / React Refresh); this relaxation is dev-only.
 * - 'unsafe-inline' is retained for styles only because React/motion set
 *   inline style attributes throughout; script-src stays nonce-based.
 * - upgrade-insecure-requests is production-only so localhost dev assets
 *   are not forced to HTTPS. Loopback hosts serving a production build
 *   over HTTP may omit it via options: Safari/WebKit has no loopback
 *   exemption for the directive, so every subresource (including JS)
 *   would be forced to a non-existent HTTPS endpoint and fail to load.
 *   Real deployments are HTTPS and always keep the directive.
 */
export function buildContentSecurityPolicy(
  nonce: string,
  isProduction: boolean,
  options?: { omitUpgradeInsecureRequests?: boolean; allowIframe?: boolean },
): string {
  // 'wasm-unsafe-eval' (prod): permits compiling the self-hosted Draco
  // decoder WASM used by the hero GLB viewer. It does NOT permit JS eval
  // or inline scripts — those remain nonce-gated.
  const scriptSources = isProduction
    ? ["'self'", `'nonce-${nonce}'`, "'wasm-unsafe-eval'"]
    : ["'self'", `'nonce-${nonce}'`, "'unsafe-eval'"];

  const connectSources = isProduction
    ? ["'self'", "https://*.supabase.co", "wss://*.supabase.co"]
    : ["'self'", "ws:", "http://localhost:*", "https://*.supabase.co", "wss://*.supabase.co"];

  const frameAncestors = options?.allowIframe
    ? "frame-ancestors 'self' https://aistudio.google.com https://*.google.com https://*.googleusercontent.com https://*.run.app"
    : "frame-ancestors 'none'";

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data: https://fonts.gstatic.com",
    `connect-src ${connectSources.join(" ")}`,
    "media-src 'self' blob: data: https:",
    "worker-src 'self' blob:",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    frameAncestors,
  ];

  if (isProduction && !options?.omitUpgradeInsecureRequests) {
    directives.push("upgrade-insecure-requests");
  }

  return directives.join("; ");
}
