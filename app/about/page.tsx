import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <p className="text-sm text-[var(--night)]/70 mb-6">
        <Link href="/" className="underline text-[var(--blue)] hover:no-underline">
          ← Back to home
        </Link>
      </p>

      <article className="rounded-xl shadow-lg bg-[var(--beige)] p-8">
        <h1 className="text-3xl font-semibold text-[var(--night)] tracking-tight">
          About us
        </h1>
        <p className="mt-2 text-lg text-[var(--night)]/80">
          Passionate about travel, dedicated to you.
        </p>

        <div className="mt-8 space-y-6 text-[var(--night)]/90 leading-relaxed">
          <p>
            We’re a travel agency built by people who love to explore. For years we’ve been sending travellers to every corner of the globe—and we still get excited every time we plan a new trip.
          </p>
          <p>
            We focus on clear advice, honest recommendations, and support before, during, and after your journey. No hidden fees, no pressure—just great destinations and smooth bookings. Your adventure is our job.
          </p>
        </div>
      </article>
    </div>
  );
}
