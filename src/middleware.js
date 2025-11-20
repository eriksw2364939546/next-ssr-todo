import { NextResponse } from "next/server";

export function middleware(request) {
    const token = request.cookies.get("auth_token");
    const { pathname } = request.nextUrl;

    // Если пользователь НЕ авторизован и пытается зайти в dashboard
    if (pathname.startsWith("/dashboard") && !token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // Если пользователь авторизован и пытается зайти на login/register
    if ((pathname === "/login" || pathname === "/register") && token) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/login", "/register"]
};