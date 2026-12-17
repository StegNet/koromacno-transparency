import { type NextRequest, NextResponse } from "next/server";

/**
 * This site is read-only: it has no Server Actions, forms or API routes. Bots
 * probe Next.js sites with forged Server Action requests (a POST with a
 * `Next-Action` header), which otherwise reach the React Server Components
 * handler and log "Server Reference ID did not match the expected format".
 * Answer them here, before any rendering. The Sentry tunnel is served by the
 * HTTP server instrumentation before this runs, so it is not affected.
 */
export function proxy(request: NextRequest) {
  if (request.headers.has("next-action")) {
    return new NextResponse(null, { status: 404 });
  }
  const method = request.method;
  if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
    return new NextResponse(null, { status: 405, headers: { Allow: "GET, HEAD, OPTIONS" } });
  }
  return NextResponse.next();
}

export const config = {
  // Everything except build assets and published files, which are static.
  matcher: ["/((?!_next/static|_next/image|dokumenti/fzoeu/|dokumenti/mzozt/).*)"],
};
