import Link from "next/link";
import { getI18n } from "@/lib/i18n";

export default async function Home() {
  const { t } = await getI18n();
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-semibold text-[var(--night)] tracking-tight">
          {t("home.hero.title")}
        </h1>
        <p className="mt-5 text-lg text-[var(--night)]/85 max-w-xl mx-auto">
          {t("home.hero.subtitle")}
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link
            href="/login"
            className="rounded-full px-6 py-3 font-medium bg-[var(--blue)] text-[var(--night)] hover:bg-[var(--hoverBlue)] transition-colors"
          >
            {t("home.hero.ctaLogin")}
          </Link>
          <a
            href="#about"
            className="rounded-full px-6 py-3 font-medium border-2 border-[var(--night)] text-[var(--night)] hover:bg-[var(--night)] hover:text-[var(--beige)] transition-colors"
          >
            {t("home.hero.ctaLearnMore")}
          </a>
        </div>
      </section>

      {/* Intro block */}
      <section id="about" className="max-w-3xl mx-auto px-6 py-12">
        <div className="rounded-xl bg-[var(--beige)] p-8 shadow-lg">
          <h2 className="text-2xl font-semibold text-[var(--night)] mb-4">
            {t("home.whyUs.title")}
          </h2>
          <p className="text-[var(--night)]/90 leading-relaxed mb-4">
            {t("home.whyUs.p1")}
          </p>
          <p className="text-[var(--night)]/90 leading-relaxed">
            {t("home.whyUs.p2")}
          </p>
        </div>
      </section>

      {/* Quick links */}
      <section className="max-w-3xl mx-auto px-6 py-12 pb-24">
        <h2 className="text-xl font-semibold text-[var(--night)] mb-4">
          {t("home.explore.title")}
        </h2>
        <ul className="grid sm:grid-cols-2 gap-3">
          <li>
            <Link
              href="/services"
              className="block p-4 rounded-lg bg-[var(--beige)] hover:bg-[var(--hoverBeige)] text-[var(--night)] font-medium transition-colors"
            >
              {t("home.explore.services")}
            </Link>
          </li>
          <li>
            <Link
              href="/countries"
              className="block p-4 rounded-lg bg-[var(--beige)] hover:bg-[var(--hoverBeige)] text-[var(--night)] font-medium transition-colors"
            >
              {t("home.explore.countries")}
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="block p-4 rounded-lg bg-[var(--beige)] hover:bg-[var(--hoverBeige)] text-[var(--night)] font-medium transition-colors"
            >
              {t("home.explore.about")}
            </Link>
          </li>
          <li>
            <Link
              href="/login"
              className="block p-4 rounded-lg bg-[var(--beige)] hover:bg-[var(--hoverBeige)] text-[var(--night)] font-medium transition-colors"
            >
              {t("home.explore.logIn")}
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
