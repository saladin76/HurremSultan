import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";

import { getCategoryPageByTemplate } from "@/lib/minbar/category-page";
import { slugFor } from "@/lib/minbar/routes";
import { faqsForPage } from "@/lib/minbar/site-pages";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import WaqfPage from "@/components/site/waqf/WaqfPage";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["sitePages"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sitePages.waqf" });
  return buildManagedPageMetadata("waqf", locale, {
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: `/${slugFor("waqf", locale)}`,
  });
}

/**
 * Waqf, built from the approved design (see `components/site/waqf`).
 *
 * A signed-in donor's name is passed down: it is the endower on the cart's waqf row,
 * as on the older waqf page.
 */
export default async function Waqf({ params }: Props) {
  const { locale } = await params;
  const [session, category, faqs] = await Promise.all([
    getServerSession(authOptions),
    getCategoryPageByTemplate("waqf", locale).catch(() => null),
    faqsForPage("waqf", locale),
  ]);

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <WaqfPage locale={locale} donorName={session?.user?.name ?? null} projects={category?.projects ?? []} faqs={faqs} />
    </MinbarMessages>
  );
}
