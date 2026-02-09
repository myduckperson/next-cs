"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect, useMemo, useState } from "react";
import en from "./en.json";
import ua from "./ua.json";
import { createT } from "@/lib/i18n-shared";

function getLocaleFromCookie(): "en" | "ua" {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/);
  const value = match?.[1]?.toLowerCase();
  return value === "ua" ? "ua" : "en";
}

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  const [locale, setLocale] = useState<"en" | "ua">("en");
  const messages = locale === "ua" ? ua : en;
  const t = useMemo(() => createT(messages), [messages]);
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);
  useEffect(() => {
    setLocale(getLocaleFromCookie());
  }, []);

  return (
    <html lang={locale}>
      <body>
        <h2>{t("globalError.title")}</h2>
        <p>{t("globalError.message")}</p>
      </body>
    </html>
  );
}
