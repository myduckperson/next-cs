"use client";

import { useEffect, useState } from "react";
import style from "./lang-switcher.module.css";

const LOCALE_COOKIE = "NEXT_LOCALE";
const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function getLocaleFromCookie(): "en" | "ua" {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/);
  const value = match?.[1]?.toLowerCase();
  return value === "ua" ? "ua" : "en";
}

export function LangSwitcher() {
  const [locale, setLocale] = useState<"en" | "ua">("en");

  useEffect(() => {
    setLocale(getLocaleFromCookie());
  }, []);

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
      return;
    }
    if (res.status === 401) {
      document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax`;
      setLocale(nextLocale);
    }
  }

  return (
    <div className={style.wrapper} aria-label="Switch language">
      <button
        type="button"
        className={style.btn}
        aria-pressed={locale === "en"}
        aria-label="English"
        onClick={() => updateLocale("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={style.btn}
        aria-pressed={locale === "ua"}
        aria-label="Українська"
        onClick={() => updateLocale("ua")}
      >
        UA
      </button>
    </div>
  );
}
