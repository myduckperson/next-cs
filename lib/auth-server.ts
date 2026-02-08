import { headers } from "next/headers";
import { getTokenFromCookie, verifyToken } from "./auth";

export async function getCurrentUser() {
  const headersList = await headers();
  const cookie = headersList.get("cookie");
  const token = getTokenFromCookie(cookie);
  if (!token) return null;
  return verifyToken(token);
}
