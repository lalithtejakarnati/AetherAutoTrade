import { NextResponse } from "next/server";
import {
  buildContentSecurityPolicy,
  generateNonce,
  NONCE_REQUEST_HEADER,
} from "@/lib/security/csp";

export function middleware() {
  const nonce = generateNonce();
  const isProduction = process.env.NODE_ENV === "production";

  // Propagate the nonce on the REQUEST headers so the Next.js renderer can
  // stamp it onto inline scripts/styles it emits for this request. Setting
  // it only on the response (the previous behaviour) meant no rendered
  // element ever carried the nonce.
  const requestHeaders = new Headers();
  requestHeaders.set(NONCE_REQUEST_HEADER, nonce);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(
    "Content-Security-Policy",
    buildContentSecurityPolicy(nonce, isProduction)
  );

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
