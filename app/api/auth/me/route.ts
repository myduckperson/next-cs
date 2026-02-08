import { NextResponse } from "next/server";
import { getTokenFromCookie, verifyToken, getAuthCookieName } from "@/lib/auth";
import { headers } from "next/headers";

export async function GET() {
  const headersList = await headers();
  const cookie = headersList.get("cookie");
  const token = getTokenFromCookie(cookie);
  if (!token) {
    return NextResponse.json({ user: null }, { status: 200 });
  }
  const payload = await verifyToken(token);
  if (!payload) {
    const res = NextResponse.json({ user: null }, { status: 200 });
    res.cookies.set(getAuthCookieName(), "", { maxAge: 0, path: "/" });
    return res;
  }
  return NextResponse.json({
    user: { id: payload.sub, email: payload.email, name: payload.name },
  });
}
