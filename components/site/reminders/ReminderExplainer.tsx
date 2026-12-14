import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { slugFor } from "@/lib/minbar/routes";

/**
 * While the public site offers no automatic charge, the recurring-giving
 * address explains the free giving reminder instead (checklist: no monthly
 * debit). Render it inside `SitePage`.
 */
export default async function ReminderExplainer({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "reminders" });
  const nav = await getTranslations({ locale, namespace: "navigation" });
  return (
    <section className="site-container max-w-[720px] py-12 md:py-16">
      <h1 className="mb-5 font-display text-[clamp(28px,4.4vw,42px)] font-bold text-ink">{t("title")}</h1>
      <p className="mb-4 text-[17px] leading-relaxed text-ink-body">{t("howTo")}</p>
      <p className="mb-8 text-[15px] leading-relaxed text-ink-mute">{t("noCharge")}</p>
      <Link
        href={`/${slugFor("projects", locale)}`}
        className="inline-flex rounded-full bg-green px-6 py-3 font-bold text-white hover:bg-green-dark"
      >
        {nav("projects")}
      </Link>
    </section>
  );
}
