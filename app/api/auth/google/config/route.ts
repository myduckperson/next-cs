import { NextResponse } from "next/server";
import { isGoogleOidcEnabled } from "@/lib/google-oidc";

export async function GET() {
  return NextResponse.json({ enabled: isGoogleOidcEnabled() });
}
