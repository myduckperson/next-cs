"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import addImg from "../images/add.png";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
        setError(data.error ?? "Registration failed");
        return;
      }
      window.location.href = "/";
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 rounded-xl shadow-lg bg-[var(--beige)]">
      <h1 className="text-2xl font-semibold mb-6 text-[var(--night)]">Create account</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[var(--night)] mb-1">
            Name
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
          {loading ? "Creating account…" : "Register"}
        </button>
      </form>
      <p className="mt-4 text-sm text-[var(--night)]">
        Already have an account?{" "}
        <Link href="/login" className="underline text-[var(--blue)]">
          Log in
        </Link>
      </p>
    </div>
  );
}
