import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { permanentRedirect } from "next/navigation";

import { banksFor } from "@/lib/minbar/banks-server";
import { miaPath, slugFor } from "@/lib/minbar/routes";
import { showsBankAccounts } from "@/lib/minbar/bank-accounts-locale";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import BankAccountsPage from "@/components/site/bank-accounts/BankAccountsPage";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["sitePages"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sitePages.bank" });
  return buildManagedPageMetadata("bankAccounts", locale, {
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: `/${slugFor("bankAccounts", locale)}`,
  });
}

/**
 * Bank accounts, built from the approved design (see `components/site/bank-accounts`).
 *
 * Indexable: a donor searching for the foundation's IBAN should find the
 * foundation's own page rather than a third-party copy of it.
 *
 * Turkish site only (checklist item 29); other locales go to the contact page.
 */
export default async function BankAccounts({ params }: Props) {
  const { locale } = await params;
  if (!showsBankAccounts(locale)) permanentRedirect(miaPath("contact", locale));
  const banks = await banksFor(locale);

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <BankAccountsPage locale={locale} banks={banks} />
    </MinbarMessages>
  );
}
