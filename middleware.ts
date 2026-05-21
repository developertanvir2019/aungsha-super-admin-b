import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "sa_access_token";
const publicRoutes = ["/login"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route),
  );
  const hasToken = Boolean(request.cookies.get(COOKIE_NAME)?.value);

  if (!isPublicRoute && !hasToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isPublicRoute && hasToken) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|api-proxy|_next/static|_next/image|favicon.ico).*)"],
};
