import { showsBankAccounts } from "@/lib/minbar/bank-accounts-locale";
import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { banksFor } from "@/lib/minbar/banks-server";
import { slugFor } from "@/lib/minbar/routes";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import ContactPage from "@/components/site/contact/ContactPage";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["sitePages"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sitePages.contact" });
  return buildManagedPageMetadata("contact", locale, {
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: `/${slugFor("contact", locale)}`,
  });
}

/** Contact us, built from the approved design (see `components/site/contact`). */
export default async function Contact({ params }: Props) {
  const { locale } = await params;
  const banks = await banksFor(locale);

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <ContactPage locale={locale} hasBanks={showsBankAccounts(locale) && banks.length > 0} />
    </MinbarMessages>
  );
}
