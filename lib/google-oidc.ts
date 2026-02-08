import * as client from "openid-client";

const GOOGLE_ISSUER = "https://accounts.google.com";
const STATE_COOKIE = "google_state";
const STATE_MAX_AGE = 60 * 5; // 5 min

export function isGoogleOidcEnabled(): boolean {
  return !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

export function getRedirectUri(): string {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  return `${base.replace(/\/$/, "")}/api/auth/google/callback`;
}

let cachedConfig: client.Configuration | null = null;

export async function getGoogleOidcConfig(): Promise<client.Configuration | null> {
  if (!isGoogleOidcEnabled()) return null;
  if (cachedConfig) return cachedConfig;
  const clientId = process.env.GOOGLE_CLIENT_ID!;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET!;
  const redirectUri = getRedirectUri();
  cachedConfig = await client.discovery(
    new URL(GOOGLE_ISSUER),
    clientId,
    {
      redirect_uris: [redirectUri],
    },
    client.ClientSecretPost(clientSecret)
  );
  // Use authorization code flow only (response_type=code). PKCE is allowed; id_token comes from token endpoint.
  return cachedConfig;
}

export function getStateCookieName(): string {
  return STATE_COOKIE;
}

export function getStateMaxAge(): number {
  return STATE_MAX_AGE;
}
