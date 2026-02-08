import Link from "next/link";

export default function CountriesPage() {
  const regions = [
    { name: "Europe", description: "City breaks, coastal escapes, and cultural tours across the continent." },
    { name: "Asia", description: "From temples and street food to beaches and megacities." },
    { name: "Americas", description: "North to south—national parks, cities, and coastlines." },
    { name: "Africa", description: "Safaris, culture, and adventure in iconic destinations." },
    { name: "Oceania", description: "Islands, reefs, and wide-open landscapes." },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <p className="text-sm text-[var(--night)]/70 mb-6">
        <Link href="/" className="underline text-[var(--blue)] hover:no-underline">
          ← Back to home
        </Link>
      </p>

      <article className="rounded-xl shadow-lg bg-[var(--beige)] p-8">
        <h1 className="text-3xl font-semibold text-[var(--night)] tracking-tight">
          Countries & regions
        </h1>
        <p className="mt-2 text-lg text-[var(--night)]/80">
          Where we can take you.
        </p>

        <p className="mt-6 leading-relaxed text-[var(--night)]/90">
          We organise trips across the globe. Whether you’re set on a country or still dreaming, we can suggest destinations and build an itinerary that fits your time and budget.
        </p>

        <ul className="mt-8 space-y-6">
          {regions.map((region) => (
            <li key={region.name} className="border-b border-[var(--night)]/10 pb-6 last:border-0 last:pb-0">
              <h2 className="text-xl font-semibold text-[var(--night)]">{region.name}</h2>
              <p className="mt-1 text-[var(--night)]/90 leading-relaxed">{region.description}</p>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
