import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getAuthCookieName, getTokenFromCookie, verifyToken } from "@/lib/auth-edge";

export async function middleware(request: NextRequest) {
  const res = NextResponse.next();
  const token = getTokenFromCookie(request.headers.get("cookie"));
  if (!token) return res;
  const payload = await verifyToken(token);
  if (!payload) {
    res.cookies.set(getAuthCookieName(), "", { maxAge: 0, path: "/" });
  }
  return res;
}
