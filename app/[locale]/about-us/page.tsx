import { showsBankAccounts } from "@/lib/minbar/bank-accounts-locale";
import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { banksFor } from "@/lib/minbar/banks-server";
import { listBooklets } from "@/lib/minbar/cms";
import { slugFor } from "@/lib/minbar/routes";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import AboutPage from "@/components/site/about/AboutPage";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["sitePages"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sitePages.about" });
  return buildManagedPageMetadata("about", locale, {
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: `/${slugFor("about", locale)}`,
  });
}

/**
 * About us, built from the approved design (see `components/site/about`).
 * The catalogue card lists the booklets published from `/dashboard/booklets`.
 */
export default async function About({ params }: Props) {
  const { locale } = await params;
  const [booklets, banks] = await Promise.all([listBooklets(locale), banksFor(locale)]);

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <AboutPage locale={locale} booklets={booklets} hasBanks={showsBankAccounts(locale) && banks.length > 0} />
    </MinbarMessages>
  );
}
