import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { slugFor } from "@/lib/minbar/routes";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import GetInvolvedPage from "@/components/site/get-involved/GetInvolvedPage";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["sitePages"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sitePages.getInvolved" });
  return buildManagedPageMetadata("getInvolved", locale, {
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: `/${slugFor("getInvolved", locale)}`,
  });
}

/** Get involved, built from the approved design (see `components/site/get-involved`). */
export default async function GetInvolved({ params }: Props) {
  const { locale } = await params;

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <GetInvolvedPage locale={locale} />
    </MinbarMessages>
  );
}
