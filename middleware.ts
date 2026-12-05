import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifyToken } from "@/lib/token";

const PUBLIC_PATHS = ["/login", "/forgot-password", "/home"];
const AUTH_PATHS = ["/login", "/forgot-password"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = verifyToken(token || "");

  const isPublic = PUBLIC_PATHS.some((p) => pathname.startsWith(p));

  if (!session && !isPublic) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (session && AUTH_PATHS.some((p) => pathname.startsWith(p))) {
    const url = req.nextUrl.clone();
    url.pathname = session.role === "super_admin" ? "/admin" : "/employee";
    url.search = "";
    return NextResponse.redirect(url);
  }

  // Role-scoped areas: signature check only (APIs do full DB validation)
  if (session && pathname.startsWith("/admin") && session.role !== "super_admin") {
    const url = req.nextUrl.clone();
    url.pathname = "/employee";
    url.search = "";
    return NextResponse.redirect(url);
  }
  if (session && pathname.startsWith("/employee") && session.role !== "employee" && session.role !== "super_admin") {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|txt|woff|woff2|ttf|otf|eot)$).*)"],
};
