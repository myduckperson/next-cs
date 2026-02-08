"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import loginImg from "../images/login.png";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState(false);

  useEffect(() => {
    fetch("/api/auth/google/config")
      .then((r) => r.json())
      .then((data) => setGoogleEnabled(data.enabled === true))
      .catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Login failed");
        return;
      }
      window.location.href = "/";
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const urlError = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("error") : null;
  const displayError = error || (urlError === "invalid_state" && "Invalid session. Try again.") || (urlError && urlError !== "invalid_state" && `Sign-in error: ${urlError}`);

  return (
    <div className="max-w-md mx-auto mt-16 p-6 rounded-xl shadow-lg bg-[var(--beige)]">
      <h1 className="text-2xl font-semibold mb-6 text-[var(--night)]">Log in</h1>
      {googleEnabled && (
        <div className="mb-6">
          <a
            href="/api/auth/google"
            className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded font-medium border-2 border-[var(--night)]/30 text-[var(--night)] hover:bg-[var(--night)]/5 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Увійти через Google
          </a>
          <p className="text-center text-sm text-[var(--night)]/70 mt-3">— або —</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[var(--night)] mb-1">
            Email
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
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3 py-2 border border-[var(--night)]/20 rounded bg-white text-[var(--night)]"
          />
        </div>
        {displayError && <p className="text-red-600 text-sm">{displayError}</p>}
        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 py-2 px-4 rounded font-medium bg-[var(--orange)] text-[var(--night)] hover:bg-[var(--hoverOrange)] disabled:opacity-50"
        >
          <Image src={loginImg} alt="" className="w-6 h-6" />
          {loading ? "Signing in…" : "Log in"}
        </button>
      </form>
      <p className="mt-4 text-sm text-[var(--night)]">
        No account?{" "}
        <Link href="/register" className="underline text-[var(--blue)]">
          Register
        </Link>
      </p>
    </div>
  );
}
