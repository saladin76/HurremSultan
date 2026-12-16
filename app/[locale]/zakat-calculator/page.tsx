import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { slugFor } from "@/lib/minbar/routes";
import { prisma } from "@/lib/prisma";
import { getSiteIdentity } from "@/lib/site-pages/service";
import { listCategories } from "@/lib/minbar/categories";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import ZakatCalculator from "@/components/minbar/zakat/ZakatCalculator";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["zakat", "homepage", "quran"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "zakat" });
  return buildManagedPageMetadata("zakatCalculator", locale, {
    title: t("calcTitle"),
    description: t("calcLead"),
    path: `/${slugFor("zakatCalculator", locale)}`,
  });
}

/**
 * Zakat calculator. The gold and silver prices per gram come from the dashboard (بيانات المؤسسة →
 * أسعار النصاب) with the day they were set, shown on the page (checklist 103); the donor can still
 * type today's price. With no price set the page shows no nisab figure rather than an invented one.
 * "Pay" puts the zakat due in the basket for the category bound to the zakat page.
 */
export default async function ZakatCalculatorPage({ params }: Props) {
  const { locale } = await params;
  const [identity, categories, template] = await Promise.all([
    getSiteIdentity().catch(() => null),
    listCategories(locale).catch(() => []),
    prisma.category.findFirst({ where: { pageTemplate: "zakat" }, select: { id: true } }).catch(() => null),
  ]);
  const price = (v: string | undefined) => (v && Number(v) > 0 ? Number(v) : undefined);
  const rates = { gold: price(identity?.zakat.goldUsd), silver: price(identity?.zakat.silverUsd), pricedOn: identity?.zakat.pricedOn || undefined };
  const category = template ? categories.find((c) => c.id === template.id) : undefined;

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <ZakatCalculator rates={rates} zakatCategory={category ? { id: category.id, name: category.name } : null} whatsappNumber={identity?.contact.whatsapp || undefined} />
    </MinbarMessages>
  );
}
