import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/auth-server";
import { CommentsSection } from "../CommentsSection";

export default async function ServicesPage() {
  const { t } = await getI18n();
  const user = await getCurrentUser();
  const currentUserId = user?.sub ? Number(user.sub) : null;
  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <p className="text-sm text-[var(--night)]/70 mb-6">
        <Link href="/" className="underline text-[var(--blue)] hover:no-underline">
          {t("common.backToHome")}
        </Link>
      </p>

      <article className="rounded-xl shadow-lg bg-[var(--beige)] p-8">
        <h1 className="text-3xl font-semibold text-[var(--night)] tracking-tight">
          {t("services.title")}
        </h1>
        <p className="mt-2 text-lg text-[var(--night)]/80">
          {t("services.subtitle")}
        </p>

        <div className="mt-8 space-y-8 text-[var(--night)]">
          <section>
            <h2 className="text-xl font-semibold mb-2">{t("services.guidedTours.title")}</h2>
            <p className="leading-relaxed text-[var(--night)]/90">
              {t("services.guidedTours.description")}
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2">{t("services.tailorMade.title")}</h2>
            <p className="leading-relaxed text-[var(--night)]/90">
              {t("services.tailorMade.description")}
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2">{t("services.flightsStays.title")}</h2>
            <p className="leading-relaxed text-[var(--night)]/90">
              {t("services.flightsStays.description")}
            </p>
          </section>
        </div>
      </article>

      <CommentsSection page="services" isLoggedIn={!!user} currentUserId={currentUserId} />
    </div>
  );
}
