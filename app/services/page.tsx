import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <p className="text-sm text-[var(--night)]/70 mb-6">
        <Link href="/" className="underline text-[var(--blue)] hover:no-underline">
          ← Back to home
        </Link>
      </p>

      <article className="rounded-xl shadow-lg bg-[var(--beige)] p-8">
        <h1 className="text-3xl font-semibold text-[var(--night)] tracking-tight">
          Services
        </h1>
        <p className="mt-2 text-lg text-[var(--night)]/80">
          How we help you see the world.
        </p>

        <div className="mt-8 space-y-8 text-[var(--night)]">
          <section>
            <h2 className="text-xl font-semibold mb-2">Guided tours</h2>
            <p className="leading-relaxed text-[var(--night)]/90">
              Join small groups and expert guides on curated itineraries. From cultural tours and wildlife safaris to food and wine trails, we handle the details so you can enjoy the trip.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2">Tailor-made trips</h2>
            <p className="leading-relaxed text-[var(--night)]/90">
              Tell us your wishes and we’ll design a holiday just for you: flights, hotels, activities, and local experiences, all in one package.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2">Flights & stays</h2>
            <p className="leading-relaxed text-[var(--night)]/90">
              Need only a flight or accommodation? We book competitive rates and can bundle them with transfers and travel insurance for peace of mind.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
