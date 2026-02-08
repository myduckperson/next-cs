import { NextResponse } from "next/server";
import * as client from "openid-client";
import {
  getGoogleOidcConfig,
  getStateCookieName,
  getStateMaxAge,
} from "@/lib/google-oidc";

const CODE_VERIFIER_COOKIE = "google_code_verifier";

export async function GET() {
  const config = await getGoogleOidcConfig();
  if (!config) {
    return NextResponse.json({ error: "Google sign-in not configured" }, { status: 503 });
  }
  const state = client.randomState();
  const codeVerifier = client.randomPKCECodeVerifier();
  const codeChallenge = await client.calculatePKCECodeChallenge(codeVerifier);
  const redirectUri = process.env.NEXT_PUBLIC_APP_URL
    ? `${process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "")}/api/auth/google/callback`
    : "http://localhost:3000/api/auth/google/callback";
  const authUrl = client.buildAuthorizationUrl(config, {
    redirect_uri: redirectUri,
    scope: "openid email profile",
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  });
  const res = NextResponse.redirect(authUrl.href, 302);
  const maxAge = getStateMaxAge();
  res.cookies.set(getStateCookieName(), state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge,
    path: "/",
  });
  res.cookies.set(CODE_VERIFIER_COOKIE, codeVerifier, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge,
    path: "/",
  });
  return res;
}
