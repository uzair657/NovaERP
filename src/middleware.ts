import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/**
 * Optimistic auth gate. This runs on the edge and only checks for the PRESENCE
 * of a valid session cookie — it does not hit the database. Real authentication
 * and all authorization (RBAC) happen server-side via `getSession()` and the
 * upcoming `can()` permission helper. Keeping middleware cheap avoids a DB call
 * on every navigation.
 */
const AUTH_ROUTES = ["/login", "/forgot-password", "/reset-password"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = Boolean(getSessionCookie(request));
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  // Signed-in users shouldn't see the auth pages.
  if (hasSession && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Everything matched by the config below (i.e. the app shell) requires a session.
  if (!hasSession && !isAuthRoute) {
    const url = new URL("/login", request.url);
    url.searchParams.set("redirectTo", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // Protect the app shell and guard the auth pages. Static assets, the Next
  // internals, and the /api/auth handler are excluded.
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
