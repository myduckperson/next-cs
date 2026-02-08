import { NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";

export async function GET() {
  const dsn = process.env.SENTRY_DSN ?? process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (!dsn) {
    return NextResponse.json(
      {
        error: "Sentry not configured",
        hint: "Add NEXT_PUBLIC_SENTRY_DSN (and optionally SENTRY_DSN) to .env and restart the server.",
      },
      { status: 400 }
    );
  }

  const err = new Error("Sentry API test error – safe to ignore");
  Sentry.captureException(err);
  await Sentry.flush(2000);

  return NextResponse.json(
    {
      ok: false,
      message: "Test error was sent to Sentry. Check your project’s Issues.",
    },
    { status: 500 }
  );
}
