import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { db } from "@/db/drizzle";
import { comments, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { getTokenFromCookie, verifyToken } from "@/lib/auth";

const VALID_PAGES = ["services", "countries", "about"] as const;

function getPage(value: string | null): (typeof VALID_PAGES)[number] | null {
  if (!value) return null;
  const page = value.toLowerCase();
  return (VALID_PAGES as readonly string[]).includes(page) ? (page as (typeof VALID_PAGES)[number]) : null;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const page = getPage(url.searchParams.get("page"));
  if (!page) {
    return NextResponse.json({ error: "Invalid page" }, { status: 400 });
  }
  const rows = await db
    .select({
      id: comments.id,
      content: comments.content,
      createdAt: comments.createdAt,
      userId: comments.userId,
      userName: users.name,
    })
    .from(comments)
    .leftJoin(users, eq(comments.userId, users.id))
    .where(eq(comments.page, page))
    .orderBy(desc(comments.createdAt))
    .limit(50);
  return NextResponse.json({ comments: rows });
}

export async function POST(request: Request) {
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
  let body: { page?: string; content?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const page = getPage(body.page ?? null);
  const content = body.content?.trim() ?? "";
  if (!page) {
    return NextResponse.json({ error: "Invalid page" }, { status: 400 });
  }
  if (!content || content.length > 1000) {
    return NextResponse.json({ error: "Invalid content" }, { status: 400 });
  }
  const userId = Number(payload.sub);
  if (!Number.isInteger(userId)) {
    return NextResponse.json({ error: "Invalid user" }, { status: 400 });
  }
  const [inserted] = await db
    .insert(comments)
    .values({ userId, page, content })
    .returning({
      id: comments.id,
      content: comments.content,
      createdAt: comments.createdAt,
      userId: comments.userId,
    });
  return NextResponse.json({
    comment: { ...inserted, userName: payload.name ?? null },
  });
}
