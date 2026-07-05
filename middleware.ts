import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
export const runtime = "nodejs";  
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const method = request.method;

  const isCommentsLikes = pathname.startsWith("/api/comments/likes");

  const isProtectedComments =
    pathname.startsWith("/api/comments") &&
    method !== "GET";

  const isProtected =
    isCommentsLikes || 
    isProtectedComments ||
    pathname.startsWith("/api/favorites") ||
    pathname.startsWith("/api/recently") ||
    pathname.startsWith("/api/users") ||
    pathname.startsWith("/api/me") ||
    pathname.startsWith("/api/commentLikes");

  if (isProtected) {
    const authHeader = request.headers.get("authorization");
    const cookieToken = request.cookies.get("token")?.value;

    let token: string | null = null;

    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    } else if (cookieToken) {
      token = cookieToken;
    }

    if (!token) {
      return NextResponse.json(
        { message: "No token available" },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json(
        { message: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", String(payload.userId));
    requestHeaders.set("x-user-name", payload.name);

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/api/comments/:path*",
    "/api/favorites/:path*",
    "/api/recently/:path*",
    "/api/users/:path*",
    "/api/me/:path*",
    "/api/commentLikes/:path*",
  ],
};