import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import SiteMapPage from "@/components/site/site-map/SiteMapPage";

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SiteMap" });
  return buildPageMetadata(locale, { title: t("title"), description: t("lead"), path: "/site-map" });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <SiteMapPage locale={locale} />;
}
