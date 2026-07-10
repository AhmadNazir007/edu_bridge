import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE_NAME = "edu_bridge_session";

const protectedRoutes = ["/student/bookings", "/consultant/dashboard", "/admin/dashboard"];

export function middleware(request: NextRequest) {
    const isProtectedRoute = protectedRoutes.some((route) =>
        request.nextUrl.pathname.startsWith(route)
    );

    if (!isProtectedRoute) {
        return NextResponse.next();
    }

    const hasSessionCookie = Boolean(request.cookies.get(SESSION_COOKIE_NAME)?.value);
    if (hasSessionCookie) {
        return NextResponse.next();
    }

    const loginUrl = new URL("/student/login", request.url);
    loginUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
}

export const config = {
    matcher: ["/student/bookings/:path*", "/consultant/dashboard/:path*", "/admin/dashboard/:path*"],
};
