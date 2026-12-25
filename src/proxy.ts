import { NextRequest, NextResponse } from "next/server";

/**
 * Next.js 16 proxy entrypoint (replaces legacy middleware.ts convention).
 * Adds lightweight response headers for routing awareness and security hardening.
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("x-powered-by", "Levithonlabs-Next16");
  response.headers.set("x-pathname", request.nextUrl.pathname);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
