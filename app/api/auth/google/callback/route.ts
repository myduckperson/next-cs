import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import * as client from "openid-client";
import { getGoogleOidcConfig, getRedirectUri, getStateCookieName } from "@/lib/google-oidc";
import { db } from "@/db/drizzle";
import { users } from "@/db/schema";
import { signToken, getAuthCookieName } from "@/lib/auth";
import { eq } from "drizzle-orm";

const CODE_VERIFIER_COOKIE = "google_code_verifier";

export async function GET(request: Request) {
  const config = await getGoogleOidcConfig();
  if (!config) {
    return NextResponse.redirect(new URL("/login?error=google_not_configured", request.url), 302);
  }
  const url = new URL(request.url);
  const errorParam = url.searchParams.get("error");
  if (errorParam) {
    return NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(errorParam)}`, request.url), 302);
  }
  const cookieStore = await cookies();
  const stateCookie = cookieStore.get(getStateCookieName())?.value;
  const codeVerifier = cookieStore.get(CODE_VERIFIER_COOKIE)?.value;
  const stateParam = url.searchParams.get("state");
  if (!stateCookie || !codeVerifier || stateCookie !== stateParam) {
    return NextResponse.redirect(new URL("/login?error=invalid_state", request.url), 302);
  }
  let tokens: Awaited<ReturnType<typeof client.authorizationCodeGrant>>;
  try {
    const redirectUri = getRedirectUri();
    console.info("Google OIDC exchange params:", {
      redirectUri,
      stateParam,
      stateCookiePresent: Boolean(stateCookie),
      codeVerifierLength: codeVerifier?.length ?? 0,
      url: request.url,
    });
    tokens = await client.authorizationCodeGrant(
      config,
      request,
      {
        expectedState: stateCookie,
        pkceCodeVerifier: codeVerifier,
      },
      { redirect_uri: redirectUri }
    );
  } catch (e) {
    const err = e as { cause?: unknown };
    console.error("Google OIDC token exchange failed:", e);
    if (err.cause) {
      console.error("Google OIDC token exchange cause:", err.cause);
    }
    return NextResponse.redirect(new URL("/login?error=token_exchange_failed", request.url), 302);
  }
  const claims = tokens.claims();
  if (!claims) {
    return NextResponse.redirect(new URL("/login?error=no_id_token", request.url), 302);
  }
  const sub = claims.sub;
  const email = (claims.email as string) ?? "";
  const name = (claims.name as string) ?? (claims.email as string) ?? "User";
  if (!email) {
    return NextResponse.redirect(new URL("/login?error=no_email", request.url), 302);
  }
  let user = await db.query.users.findFirst({
    where: eq(users.googleId, sub),
    columns: { id: true, email: true, name: true },
  });
  if (!user) {
    user = await db.query.users.findFirst({
      where: eq(users.email, email),
      columns: { id: true, email: true, name: true },
    });
    if (user) {
      await db.update(users).set({ googleId: sub }).where(eq(users.id, user.id));
    }
  }
  if (!user) {
    const [inserted] = await db
      .insert(users)
      .values({
        email,
        name,
        password: null,
        googleId: sub,
      })
      .returning({ id: users.id, email: users.email, name: users.name });
    user = inserted;
  }
  if (!user) {
    return NextResponse.redirect(new URL("/login?error=create_failed", request.url), 302);
  }
  const token = await signToken({
    sub: String(user.id),
    email: user.email,
    name: user.name,
  });
  const baseUrl = new URL(request.url).origin;
  const res = NextResponse.redirect(`${baseUrl}/`, 302);
  res.cookies.set(getAuthCookieName(), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
  res.cookies.set(getStateCookieName(), "", { maxAge: 0, path: "/" });
  res.cookies.set(CODE_VERIFIER_COOKIE, "", { maxAge: 0, path: "/" });
  return res;
}
