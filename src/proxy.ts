import { NextResponse, type NextRequest } from "next/server";
import {
  buildContentSecurityPolicy,
  generateNonce,
  NONCE_REQUEST_HEADER,
} from "@/lib/security/csp";

export function proxy(request: NextRequest) {
  const nonce = generateNonce();
  const isProduction = process.env.NODE_ENV === "production";

  // Propagate the nonce on the REQUEST headers so the Next.js renderer can
  // stamp it onto inline scripts/styles it emits for this request. Setting
  // it only on the response (the previous behaviour) meant no rendered
  // element ever carried the nonce.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(NONCE_REQUEST_HEADER, nonce);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  // Loopback hosts have no TLS endpoint to upgrade to; omitting the
  // directive there keeps Safari/WebKit able to load JS from a local
  // production build. HTTPS deployments always keep it.
  const isLoopback = ["localhost", "127.0.0.1", "::1"].includes(
    request.nextUrl.hostname,
  );
  const allowIframe =
    !isProduction ||
    request.nextUrl.hostname.endsWith(".run.app") ||
    request.headers.get("sec-fetch-dest") === "iframe";
  response.headers.set(
    "Content-Security-Policy",
    buildContentSecurityPolicy(nonce, isProduction, {
      omitUpgradeInsecureRequests: isLoopback,
      allowIframe,
    }),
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
