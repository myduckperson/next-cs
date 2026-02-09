"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import addImg from "../images/add.png";
import en from "../en.json";
import ua from "../ua.json";
import { createT } from "@/lib/i18n-shared";

function getLocaleFromCookie(): "en" | "ua" {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/);
  const value = match?.[1]?.toLowerCase();
  return value === "ua" ? "ua" : "en";
}

export default function RegisterPage() {
  const [locale, setLocale] = useState<"en" | "ua">("en");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const messages = locale === "ua" ? ua : en;
  const t = useMemo(() => createT(messages), [messages]);
  useEffect(() => {
    setLocale(getLocaleFromCookie());
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? t("errors.registrationFailed"));
        return;
      }
      window.location.href = "/";
    } catch {
      setError(t("errors.somethingWrong"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 rounded-xl shadow-lg bg-[var(--beige)]">
      <h1 className="text-2xl font-semibold mb-6 text-[var(--night)]">{t("auth.register.title")}</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[var(--night)] mb-1">
            {t("auth.register.nameLabel")}
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 border border-[var(--night)]/20 rounded bg-white text-[var(--night)]"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[var(--night)] mb-1">
            {t("auth.register.emailLabel")}
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 border border-[var(--night)]/20 rounded bg-white text-[var(--night)]"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-[var(--night)] mb-1">
            {t("auth.register.passwordLabel")}
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full px-3 py-2 border border-[var(--night)]/20 rounded bg-white text-[var(--night)]"
          />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 py-2 px-4 rounded font-medium bg-[var(--blue)] text-[var(--night)] hover:bg-[var(--hoverBlue)] disabled:opacity-50"
        >
          <Image src={addImg} alt="" className="w-6 h-6" />
          {loading ? t("auth.register.creating") : t("auth.register.submit")}
        </button>
      </form>
      <p className="mt-4 text-sm text-[var(--night)]">
        {t("auth.register.hasAccount")}{" "}
        <Link href="/login" className="underline text-[var(--blue)]">
          {t("auth.register.loginLink")}
        </Link>
      </p>
    </div>
  );
}
