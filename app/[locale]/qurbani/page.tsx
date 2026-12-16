import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { getCategoryPageByTemplate } from "@/lib/minbar/category-page";
import { listReports } from "@/lib/minbar/cms";
import { faqsForPage } from "@/lib/minbar/site-pages";
import { slugFor } from "@/lib/minbar/routes";
import { siteName } from "@/lib/site-config";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import QurbaniPage from "@/components/site/qurbani/QurbaniPage";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["sitePages"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sitePages.qurbani" });
  return buildManagedPageMetadata("qurbani", locale, {
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: `/${slugFor("qurbani", locale)}`,
  });
}

/**
 * Qurbani, built from the approved design (see `components/site/qurbani`). The animals
 * are the shares campaigns of the category bound to this page; the hero's report button
 * is the first published report whose slug mentions "qurbani".
 */
export default async function Qurbani({ params }: Props) {
  const { locale } = await params;
  const [category, faqs, reports] = await Promise.all([
    getCategoryPageByTemplate("qurbani", locale).catch(() => null),
    faqsForPage("qurbani", locale),
    listReports(locale).catch(() => []),
  ]);
  const found = reports.find((r) => r.slug.includes("qurbani") && r.fileUrl);
  const report = found ? { title: found.title, href: found.fileUrl } : null;

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <QurbaniPage locale={locale} category={category} faqs={faqs} report={report} org={siteName(locale)} />
    </MinbarMessages>
  );
}
