import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CSP_POLICY = [
  "default-src 'self'",
  // Scripts: inline scripts needed for Next.js hydration, Three.js, GSAP
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://fonts.googleapis.com",
  // Styles: Tailwind needs unsafe-inline for JIT, fonts from Google Fonts
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  // Fonts from Google Fonts
  "font-src 'self' https://fonts.gstatic.com",
  // Images: self, data URIs for placeholders, https for external images
  "img-src 'self' data: https:",
  // Connect: API routes, potential external services
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
  // Frames: none for security
  "frame-src 'none'",
  // Objects: none
  "object-src 'none'",
  // Base URI: self only
  "base-uri 'self'",
  // Form actions: self only
  "form-action 'self'",
  // Frame ancestors: none (prevents clickjacking)
  "frame-ancestors 'none'",
  // Upgrade insecure requests
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = {
  "Content-Security-Policy": CSP_POLICY,
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
};

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Apply security headers
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // Generate CSP nonce for inline scripts if needed
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  response.headers.set("x-csp-nonce", nonce);

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes - they handle their own headers)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.svg$|.*\\.webp$|.*\\.ico$|.*\\.webmanifest$).*)",
  ],
};