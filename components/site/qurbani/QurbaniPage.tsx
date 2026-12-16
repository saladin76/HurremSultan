import { getTranslations } from "next-intl/server";
import type { CategoryPageContent } from "@/lib/minbar/category-page";
import type { SitePageFaq } from "@/lib/minbar/site-pages";
import SitePage from "../SitePage";
import Faq from "../Faq";
import QurbaniHero from "./QurbaniHero";
import QurbaniPicker from "./QurbaniPicker";
import { qurbaniAnimals } from "./options";

/**
 * Qurbani, built from the approved design (`components/pages/qurbani.tsx`).
 *
 * The animals and countries are the shares campaigns of the category bound to the
 * qurbani page (`getCategoryPageByTemplate("qurbani")`), one per animal and country. The
 * journey is that category's info cards when it has any; the FAQ is the dashboard FAQs
 * filed under "qurbani". Each falls back to the design's copy from the messages.
 */
export default async function QurbaniPage({
  locale,
  category,
  faqs,
  report,
  org,
}: {
  locale: string;
  category: CategoryPageContent | null;
  faqs: SitePageFaq[];
  report: { title: string; href: string } | null;
  org: string;
}) {
  const t = await getTranslations({ locale, namespace: "sitePages.qurbani" });
  const animals = category ? qurbaniAnimals(category.projects, { id: category.id, name: category.name }) : [];
  const steps = category?.cards.length
    ? category.cards.map((c) => ({ title: c.title, body: c.body }))
    : [1, 2, 3, 4].map((n) => ({ title: t(`step${n}Title`), body: t(`step${n}Text`) }));
  const faqItems = faqs.length ? faqs : [1, 2, 3, 4].map((n) => ({ q: t(`faq${n}Q`), a: t(`faq${n}A`) }));

  return (
    <SitePage>
      <QurbaniHero report={report} />

      <section id="pick" className="site-section site-container scroll-mt-24">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="font-bold text-pink">{t("pickKicker")}</span>
            <h2 className="mt-1.5 text-[clamp(34px,4.4vw,54px)] font-bold leading-[1.05]">
              {t("pickTitleLine1")}
              <br />
              {t("pickTitleLine2")}
            </h2>
          </div>
          <p className="max-w-[420px] leading-[1.8] text-ink-body">{t("pickLead")}</p>
        </div>
        {animals.length ? (
          <QurbaniPicker animals={animals} org={org} />
        ) : (
          <div className="flex flex-col items-center gap-2 rounded-[30px] border border-ivory-line bg-white px-6 py-14 text-center">
            <b className="font-display text-[26px]">{t("emptyTitle")}</b>
            <span className="max-w-[460px] leading-[1.8] text-ink-body">{t("emptyText")}</span>
          </div>
        )}
      </section>

      <section className="site-section site-container">
        <h2 className="text-[clamp(32px,4vw,46px)] font-bold">{t("journeyTitle")}</h2>
        <div className="mb-6 mt-2.5 h-1 w-14 rounded bg-gold" />
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col gap-1.5 rounded-[22px] bg-white p-[22px]">
              <b className="font-display text-4xl text-gold">{String(i + 1).padStart(2, "0")}</b>
              <b className="font-display text-xl">{s.title}</b>
              <span className="text-sm leading-[1.7] text-ink-body">{s.body}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="site-section site-container">
        <Faq items={faqItems} className="lg:grid lg:grid-cols-2 lg:items-start" />
      </section>
    </SitePage>
  );
}
