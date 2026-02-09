import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/auth-server";
import { CommentsSection } from "../CommentsSection";

export default async function CountriesPage() {
  const { t } = await getI18n();
  const user = await getCurrentUser();
  const currentUserId = user?.sub ? Number(user.sub) : null;
  const regions = [
    { name: t("countries.regions.europe"), description: t("countries.regions.europeDesc") },
    { name: t("countries.regions.asia"), description: t("countries.regions.asiaDesc") },
    { name: t("countries.regions.americas"), description: t("countries.regions.americasDesc") },
    { name: t("countries.regions.africa"), description: t("countries.regions.africaDesc") },
    { name: t("countries.regions.oceania"), description: t("countries.regions.oceaniaDesc") },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <p className="text-sm text-[var(--night)]/70 mb-6">
        <Link href="/" className="underline text-[var(--blue)] hover:no-underline">
          {t("common.backToHome")}
        </Link>
      </p>

      <article className="rounded-xl shadow-lg bg-[var(--beige)] p-8">
        <h1 className="text-3xl font-semibold text-[var(--night)] tracking-tight">
          {t("countries.title")}
        </h1>
        <p className="mt-2 text-lg text-[var(--night)]/80">
          {t("countries.subtitle")}
        </p>

        <p className="mt-6 leading-relaxed text-[var(--night)]/90">
          {t("countries.intro")}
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

      <CommentsSection page="countries" isLoggedIn={!!user} currentUserId={currentUserId} />
    </div>
  );
}
