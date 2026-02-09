"use client";

import { useEffect, useMemo, useState } from "react";
import style from "./lang-switcher.module.css";
import en from "./en.json";
import ua from "./ua.json";
import { createT } from "@/lib/i18n-shared";

const LOCALE_COOKIE = "NEXT_LOCALE";
const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function getLocaleFromCookie(): "en" | "ua" {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/);
  const value = match?.[1]?.toLowerCase();
  return value === "ua" ? "ua" : "en";
}

export function LangSwitcher({ initialLocale }: { initialLocale: "en" | "ua" }) {
  const [locale, setLocale] = useState<"en" | "ua">(initialLocale);
  const messages = locale === "ua" ? ua : en;
  const t = useMemo(() => createT(messages), [messages]);

  useEffect(() => {
    const fromCookie = getLocaleFromCookie();
    setLocale(fromCookie ?? initialLocale);
  }, [initialLocale]);

  async function updateLocale(nextLocale: "en" | "ua") {
    if (nextLocale === locale) return;
    const res = await fetch("/api/auth/locale", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locale: nextLocale }),
      credentials: "include",
    });
    if (res.ok) {
      setLocale(nextLocale);
      window.location.reload();
      return;
    }
    if (res.status === 401) {
      document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax`;
      setLocale(nextLocale);
      window.location.reload();
    }
  }

  return (
    <div className={style.wrapper} aria-label={t("lang.switchLabel")}>
      <button
        type="button"
        className={style.btn}
        aria-pressed={locale === "en"}
        aria-label={t("lang.en")}
        onClick={() => updateLocale("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={style.btn}
        aria-pressed={locale === "ua"}
        aria-label={t("lang.ua")}
        onClick={() => updateLocale("ua")}
      >
        UA
      </button>
    </div>
  );
}
