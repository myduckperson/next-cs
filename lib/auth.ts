import * as jose from "jose";
import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-change-in-production";
const SALT_LEN = 16;
const KEY_LEN = 64;
const COOKIE_NAME = "auth";

export type JWTPayload = { sub: string; email: string; name: string; iat?: number; exp?: number };

function getSecret() {
  return new TextEncoder().encode(JWT_SECRET);
}

export function hashPassword(password: string): string {
  const salt = randomBytes(SALT_LEN).toString("hex");
  const key = scryptSync(password, salt, KEY_LEN).toString("hex");
  return `${salt}:${key}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const keyBuf = Buffer.from(key, "hex");
  const derived = scryptSync(password, salt, KEY_LEN);
  return keyBuf.length === derived.length && timingSafeEqual(keyBuf, derived);
}

export async function signToken(payload: JWTPayload): Promise<string> {
  return new jose.SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jose.jwtVerify(token, getSecret());
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

export function getAuthCookieName(): string {
  return COOKIE_NAME;
}

export function getTokenFromCookie(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
  return match ? match[1].trim() : null;
}
