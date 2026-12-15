import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import { listCategories } from "@/lib/minbar/categories";
import { listProjects, type MinbarProject } from "@/lib/minbar/projects";
import { miaPath, type MinbarRoute } from "@/lib/minbar/routes";
import { getPublicSectors } from "@/lib/site-pages/service";

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SiteMap" });
  return buildPageMetadata(locale, { title: t("title"), description: t("lead"), path: "/site-map" });
}

/** The site's pages, grouped as the footer groups them (route, label key in `navigation`). */
const GROUPS: ReadonlyArray<{ titleKey: string; links: ReadonlyArray<[MinbarRoute | "gift" | "videos" | "board", string]> }> = [
  { titleKey: "groupDonate", links: [["home", "home"], ["projects", "projects"], ["zakatCalculator", "zakat"], ["waqf", "waqf"], ["qurbani", "qurbani"], ["sheIsTheSupport", "sheIsTheSupport"], ["gift", "gift"], ["recurring", "recurring"]] },
  { titleKey: "groupFoundation", links: [["about", "about"], ["board", "board"], ["sectors", "sectors"], ["getInvolved", "getInvolved"], ["volunteer", "volunteer"], ["partner", "partner"], ["bankAccounts", "bankAccounts"], ["contact", "contact"]] },
  { titleKey: "groupKnowledge", links: [["news", "news"], ["blog", "blog"], ["videos", "videos"]] },
  { titleKey: "legal", links: [["privacy", "privacy"], ["terms", "terms"], ["donationPolicy", "donationPolicy"], ["cookies", "cookies"], ["accessibility", "accessibility"]] },
];

/**
 * The readable sitemap (checklist 116): every page, then every published project under its first
 * cause. Linked from the footer; search engines read /sitemap.xml.
 */
export default async function SiteMapPage({ params }: Props) {
  const { locale } = await params;
  const [t, tNav, categories, projects, sectors] = await Promise.all([
    getTranslations({ locale, namespace: "SiteMap" }),
    getTranslations({ locale, namespace: "navigation" }),
    listCategories(locale).catch(() => []),
    listProjects(locale).catch(() => []),
    getPublicSectors().catch(() => []),
  ]);
  const href = (route: MinbarRoute | "gift" | "videos" | "board") => (route === "board" ? miaPath("about", locale, "board") : route === "gift" || route === "videos" ? `/${locale}/${route}` : miaPath(route, locale));
  const label = (route: string, key: string) => (route === "gift" ? t("gift") : route === "videos" ? t("videos") : tNav(key));
  const byCategory = new Map<string, MinbarProject[]>();
  const loose: MinbarProject[] = [];
  for (const p of projects) {
    const first = p.categories[0]?.id;
    if (first && categories.some((c) => c.id === first)) byCategory.set(first, [...(byCategory.get(first) ?? []), p]);
    else loose.push(p);
  }
  const list = "m-0 grid list-none gap-2 p-0";
  const a = "text-[15px] leading-7 text-ink underline-offset-4 hover:underline";
  return (
    <div className="site-container py-10 md:py-16">
      <h1 className="font-display text-[clamp(30px,3.6vw,44px)] font-bold">{t("title")}</h1>
      <p className="mt-2 max-w-[60ch] text-[17px] leading-8 text-ink-body">{t("lead")}</p>
      <section aria-labelledby="sm-pages" className="mt-10">
        <h2 id="sm-pages" className="mb-5 text-2xl font-bold">{t("pages")}</h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((g) => (
            <div key={g.titleKey}>
              <h3 className="mb-3 text-lg font-bold">{tNav(g.titleKey)}</h3>
              <ul className={list}>{g.links.filter(([route]) => route !== "sectors" || sectors.length > 0).map(([route, key]) => <li key={route}><Link className={a} href={href(route)}>{label(route, key)}</Link></li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      {projects.length ? (
        <section aria-labelledby="sm-projects" className="mt-12">
          <h2 id="sm-projects" className="mb-5 text-2xl font-bold">{t("byCause")}</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {categories.filter((c) => byCategory.has(c.id)).map((c) => (
              <div key={c.id}>
                <h3 className="mb-3 text-lg font-bold"><Link className={a} href={c.href}>{c.name}</Link></h3>
                <ul className={list}>{byCategory.get(c.id)!.map((p) => <li key={p.id}><Link className={a} href={miaPath("projectDetail", locale, p.slug)}>{p.title}</Link></li>)}</ul>
              </div>
            ))}
            {loose.length ? (
              <div>
                <h3 className="mb-3 text-lg font-bold">{t("otherProjects")}</h3>
                <ul className={list}>{loose.map((p) => <li key={p.id}><Link className={a} href={miaPath("projectDetail", locale, p.slug)}>{p.title}</Link></li>)}</ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
