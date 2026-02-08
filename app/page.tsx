import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-semibold text-[var(--night)] tracking-tight">
          Your next adventure starts here
        </h1>
        <p className="mt-5 text-lg text-[var(--night)]/85 max-w-xl mx-auto">
          We plan trips that fit you—weekend getaways, family holidays, or once-in-a-lifetime journeys. No cookie-cutter itineraries.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link
            href="/login"
            className="rounded-full px-6 py-3 font-medium bg-[var(--blue)] text-[var(--night)] hover:bg-[var(--hoverBlue)] transition-colors"
          >
            Log in
          </Link>
          <a
            href="#about"
            className="rounded-full px-6 py-3 font-medium border-2 border-[var(--night)] text-[var(--night)] hover:bg-[var(--night)] hover:text-[var(--beige)] transition-colors"
          >
            Learn more
          </a>
        </div>
      </section>

      {/* Intro block */}
      <section id="about" className="max-w-3xl mx-auto px-6 py-12">
        <div className="rounded-xl bg-[var(--beige)] p-8 shadow-lg">
          <h2 className="text-2xl font-semibold text-[var(--night)] mb-4">
            Why book with us
          </h2>
          <p className="text-[var(--night)]/90 leading-relaxed mb-4">
            We’re a travel agency that cares about the trip you actually want. Guided tours, tailor-made itineraries, or just flights and hotels—we keep it clear, honest, and hassle-free.
          </p>
          <p className="text-[var(--night)]/90 leading-relaxed">
            Use the menu above to explore our services, destinations, and how to get in touch. Ready to plan? Log in or reach out and we’ll take it from there.
          </p>
        </div>
      </section>

      {/* Quick links */}
      <section className="max-w-3xl mx-auto px-6 py-12 pb-24">
        <h2 className="text-xl font-semibold text-[var(--night)] mb-4">
          Explore
        </h2>
        <ul className="grid sm:grid-cols-2 gap-3">
          <li>
            <Link
              href="/services"
              className="block p-4 rounded-lg bg-[var(--beige)] hover:bg-[var(--hoverBeige)] text-[var(--night)] font-medium transition-colors"
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/countries"
              className="block p-4 rounded-lg bg-[var(--beige)] hover:bg-[var(--hoverBeige)] text-[var(--night)] font-medium transition-colors"
            >
              Countries
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="block p-4 rounded-lg bg-[var(--beige)] hover:bg-[var(--hoverBeige)] text-[var(--night)] font-medium transition-colors"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/login"
              className="block p-4 rounded-lg bg-[var(--beige)] hover:bg-[var(--hoverBeige)] text-[var(--night)] font-medium transition-colors"
            >
              Log in
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
