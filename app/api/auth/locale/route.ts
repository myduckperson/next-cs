import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { db } from "@/db/drizzle";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getTokenFromCookie, verifyToken } from "@/lib/auth";

const LOCALE_COOKIE = "NEXT_LOCALE";
const VALID_LOCALES = ["en", "ua"] as const;
const MAX_AGE = 60 * 60 * 24 * 365; // 1 year

export async function PATCH(request: Request) {
  const headersList = await headers();
  const cookie = headersList.get("cookie");
  const token = getTokenFromCookie(cookie);
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const payload = await verifyToken(token);
  if (!payload) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let body: { locale?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const locale = typeof body.locale === "string" ? body.locale.toLowerCase() : "";
  if (!VALID_LOCALES.includes(locale as (typeof VALID_LOCALES)[number])) {
    return NextResponse.json(
      { error: "Invalid locale. Use 'en' or 'ua'." },
      { status: 400 }
    );
  }
  const userId = Number(payload.sub);
  if (!Number.isInteger(userId)) {
    return NextResponse.json({ error: "Invalid user" }, { status: 400 });
  }
  await db.update(users).set({ locale }).where(eq(users.id, userId));
  const res = NextResponse.json({ locale });
  res.cookies.set(LOCALE_COOKIE, locale, {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: MAX_AGE,
    path: "/",
  });
  return res;
}
