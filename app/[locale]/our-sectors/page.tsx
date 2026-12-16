import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import { slugFor } from "@/lib/minbar/routes";
import SectorsPage from "@/components/site/sectors/SectorsPage";

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Sectors" });
  return buildPageMetadata(locale, { title: t("title"), description: t("lead"), path: `/${slugFor("sectors", locale)}` });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <SectorsPage locale={locale} />;
}
