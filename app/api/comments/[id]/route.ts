import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { db } from "@/db/drizzle";
import { comments } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getTokenFromCookie, verifyToken } from "@/lib/auth";
import superusers from "@/config/superusers.json";

async function getAuthUser() {
  const headersList = await headers();
  const cookie = headersList.get("cookie");
  const token = getTokenFromCookie(cookie);
  if (!token) return null;
  const payload = await verifyToken(token);
  if (!payload) return null;
  const userId = Number(payload.sub);
  if (!Number.isInteger(userId)) return null;
  return { userId, email: payload.email };
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const auth = await getAuthUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = Number(params.id);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  let body: { content?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const content = body.content?.trim() ?? "";
  if (!content || content.length > 1000) {
    return NextResponse.json({ error: "Invalid content" }, { status: 400 });
  }
  const existing = await db.query.comments.findFirst({
    where: eq(comments.id, id),
    columns: { id: true, userId: true },
  });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (existing.userId !== auth.userId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const [updated] = await db
    .update(comments)
    .set({ content })
    .where(eq(comments.id, id))
    .returning({
      id: comments.id,
      content: comments.content,
      createdAt: comments.createdAt,
      userId: comments.userId,
    });
  return NextResponse.json({ comment: updated });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const auth = await getAuthUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = Number(params.id);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  const existing = await db.query.comments.findFirst({
    where: eq(comments.id, id),
    columns: { id: true, userId: true },
  });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const isSuperuser = superusers.emails
    .map((email) => email.toLowerCase())
    .includes(auth.email.toLowerCase());
  if (existing.userId !== auth.userId && !isSuperuser) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await db.delete(comments).where(eq(comments.id, id));
  return NextResponse.json({ ok: true });
}
