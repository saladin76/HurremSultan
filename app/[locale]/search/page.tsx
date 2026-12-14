import type { Metadata } from "next";
import { showsBankAccounts } from "@/lib/minbar/bank-accounts-locale";
import { getTranslations } from "next-intl/server";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { banksFor } from "@/lib/minbar/banks-server";
import { listProjects } from "@/lib/minbar/projects";
import { searchPublicContent, type PublicSearchItem } from "@/lib/minbar/public-search";
import { miaPath } from "@/lib/minbar/routes";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import SitePage from "@/components/site/SitePage";
import SearchPage, { type SearchSitePage } from "@/components/site/search/SearchPage";

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sitePages.search" });
  return { title: t("metaTitle"), robots: { index: false, follow: true } };
}

/** Site search, built from the approved design (see `components/site/search`). */
export default async function Search({ params, searchParams }: Props) {
  const [{ locale: raw }, query] = await Promise.all([params, searchParams]);
  const locale = SUPPORTED_LOCALES.includes(raw as (typeof SUPPORTED_LOCALES)[number]) ? raw : "ar";
  const q = (query.q ?? "").trim().slice(0, 90);

  const [initialItems, projects, banks] = await Promise.all([
    q.length >= 2 ? searchPublicContent(locale, q, 48) : Promise.resolve([]),
    listProjects(locale),
    banksFor(locale),
  ]);

  /* With no query the design lists every project. */
  const browse: PublicSearchItem[] = projects.map((p) => ({
    id: `project-${p.id}`,
    type: "project",
    title: p.title,
    summary: "",
    href: miaPath("projectDetail", locale, p.slug),
    image: null,
    category: p.regionLabel ?? p.categories[0]?.label ?? null,
    progress: p.goal && p.goal > 0 ? Math.min(100, Math.round((p.raised / p.goal) * 100)) : null,
  }));

  /* The design's pages group, limited to pages this site has today. */
  const pages: SearchSitePage[] = [
    { key: "pageZakat", href: miaPath("zakatCalculator", locale) },
    { key: "pageWaqf", href: miaPath("waqf", locale) },
    { key: "pageShe", href: miaPath("sheIsTheSupport", locale) },
    { key: "pageQurbani", href: miaPath("qurbani", locale) },
    { key: "pageGift", href: `/${locale}/gift` },
    ...(banks.length && showsBankAccounts(locale) ? [{ key: "pageBanks", href: miaPath("bankAccounts", locale) }] : []),
    { key: "pageAbout", href: miaPath("about", locale) },
    { key: "pageVolunteer", href: `${miaPath("getInvolved", locale)}#volunteer` },
    { key: "pageContact", href: miaPath("contact", locale) },
    { key: "pagePrivacy", href: miaPath("privacy", locale) },
  ];

  return (
    <MinbarMessages locale={locale} namespaces={["sitePages"]}>
      <SitePage>
        <SearchPage initialQuery={q} initialItems={initialItems} browse={browse} pages={pages} />
      </SitePage>
    </MinbarMessages>
  );
}
