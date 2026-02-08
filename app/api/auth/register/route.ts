import { NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { users } from "@/db/schema";
import { hashPassword, signToken, getAuthCookieName } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, name } = body as { email?: string; password?: string; name?: string };
    if (!email?.trim() || !password || !name?.trim()) {
      return NextResponse.json(
        { error: "Email, password and name are required" },
        { status: 400 }
      );
    }
    const existing = await db.query.users.findFirst({ where: eq(users.email, email.trim()) });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }
    const hashed = hashPassword(password);
    const [user] = await db
      .insert(users)
      .values({
        email: email.trim(),
        name: name.trim(),
        password: hashed,
      })
      .returning({ id: users.id, email: users.email, name: users.name });
    if (!user) {
      return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
    }
    const token = await signToken({
      sub: String(user.id),
      email: user.email,
      name: user.name,
    });
    const res = NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } });
    res.cookies.set(getAuthCookieName(), token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    return res;
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
