import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/auth-server";
import { CommentsSection } from "../CommentsSection";

export default async function AboutPage() {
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
          {t("about.title")}
        </h1>
        <p className="mt-2 text-lg text-[var(--night)]/80">
          {t("about.subtitle")}
        </p>

        <div className="mt-8 space-y-6 text-[var(--night)]/90 leading-relaxed">
          <p>
            {t("about.p1")}
          </p>
          <p>
            {t("about.p2")}
          </p>
        </div>
      </article>

      <CommentsSection page="about" isLoggedIn={!!user} currentUserId={currentUserId} />
    </div>
  );
}
