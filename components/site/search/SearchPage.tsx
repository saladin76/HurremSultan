"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { PublicSearchItem } from "@/lib/minbar/public-search";
import { cn } from "@/lib/utils";
import { forwardArrow } from "../SitePage";

/** A site page offered in the "Pages" group; titles come from `sitePages.search`. */
export interface SearchSitePage {
  key: string;
  href: string;
}

type Row = { title: string; sub: string; href: string };

const SearchIcon = ({ size = 18, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

/**
 * Site search, built from the approved design (`components/pages/search.tsx`).
 *
 * Results are live, like the design, but from the site's real catalogue: projects and
 * posts come from `GET /api/minbar/search` (the same index as the header search), and the
 * pages group filters the site pages passed in. With no query, the page lists every
 * published project and every page, as the design does.
 */
export default function SearchPage({ initialQuery, initialItems, browse, pages }: { initialQuery: string; initialItems: PublicSearchItem[]; browse: PublicSearchItem[]; pages: SearchSitePage[] }) {
  const t = useTranslations("sitePages.search");
  const locale = useLocale();
  const [q, setQ] = useState(initialQuery);
  const [items, setItems] = useState<PublicSearchItem[]>(initialItems);
  const [loading, setLoading] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const term = q.trim();
    const url = new URL(window.location.href);
    if (term) url.searchParams.set("q", term);
    else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url);
    if (term.length < 2) {
      setItems([]);
      setLoading(false);
      return;
    }
    const abort = new AbortController();
    setLoading(true);
    const timer = setTimeout(() => {
      fetch(`/api/minbar/search?locale=${encodeURIComponent(locale)}&take=48&q=${encodeURIComponent(term.slice(0, 90))}`, { signal: abort.signal })
        .then((res) => (res.ok ? res.json() : { items: [] }))
        .then((data: { items?: PublicSearchItem[] }) => setItems(data.items ?? []))
        .catch(() => {})
        .finally(() => {
          if (!abort.signal.aborted) setLoading(false);
        });
    }, 250);
    return () => {
      clearTimeout(timer);
      abort.abort();
    };
  }, [q, locale]);

  const dateFmt = useMemo(() => new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { day: "numeric", month: "long", year: "numeric" }), [locale]);
  const term = q.trim();
  const searching = term.length > 0;

  const groups = useMemo(() => {
    const source = searching ? items : browse;
    const projectSub = (p: PublicSearchItem) => [p.category, p.progress != null ? `${p.progress}%` : ""].filter(Boolean).join(" · ");
    const postSub = (p: PublicSearchItem) => [p.type === "article" ? t("blog") : t("news"), p.date ? dateFmt.format(new Date(p.date)) : ""].filter(Boolean).join(" · ");
    const needle = term.toLocaleLowerCase(locale);
    const pageRows: Row[] = pages
      .map((p) => ({ title: t(`${p.key}Title`), sub: t(`${p.key}Text`), href: p.href }))
      .filter((p) => !needle || `${p.title} ${p.sub}`.toLocaleLowerCase(locale).includes(needle));
    return [
      { key: "projects", title: t("groupProjects"), dot: "bg-green", rows: source.filter((i) => i.type === "project").map((i) => ({ title: i.title, sub: projectSub(i), href: i.href })) },
      { key: "pages", title: t("groupPages"), dot: "bg-pink", rows: pageRows },
      { key: "posts", title: t("groupPosts"), dot: "bg-blue", rows: source.filter((i) => i.type !== "project").map((i) => ({ title: i.title, sub: postSub(i), href: i.href })) },
    ].filter((g) => g.rows.length);
  }, [searching, items, browse, pages, term, locale, t, dateFmt]);

  const popular = t("popular").split("|");

  return (
    <>
      <section className="site-container pt-9 md:pt-16">
        <h1 className="text-[clamp(36px,4.6vw,60px)] font-extrabold">{t("title")}</h1>
        <label className="mt-5 flex items-center gap-3 rounded-3xl bg-white px-5 shadow-[0_8px_30px_rgba(23,62,72,.06)]">
          <SearchIcon size={22} className="text-ink-mute" />
          <input autoFocus type="search" aria-label={t("inputLabel")} value={q} maxLength={90} onChange={(e) => setQ(e.target.value)} placeholder={t("placeholder")} className="h-[68px] min-w-0 flex-1 bg-transparent text-xl outline-none" />
        </label>
        <div className="mt-3.5 flex flex-wrap gap-2">
          <span className="self-center text-sm text-ink-mute">{t("popularLabel")}</span>
          {popular.map((word) => (
            <button key={word} type="button" onClick={() => setQ(word)} className="h-[38px] rounded-full border border-ivory-line bg-white px-3.5 text-sm">
              {word}
            </button>
          ))}
        </div>
      </section>
      <section className={cn("site-container mt-7 flex flex-col gap-6 transition-opacity", loading && "opacity-60")} aria-busy={loading}>
        {groups.map((g) => (
          <div key={g.key}>
            <div className="mb-2.5 flex items-baseline justify-between">
              <b className="font-display text-2xl">{g.title}</b>
              <span className="text-[13px] text-ink-mute">{t("count", { count: g.rows.length })}</span>
            </div>
            <div className="overflow-hidden rounded-[22px] bg-white">
              {g.rows.map((row) => (
                <Link key={row.href + row.title} href={row.href} className="flex items-center gap-3.5 border-b border-ivory-rule px-5 py-3.5 last:border-0 hover:bg-ivory">
                  <span className={cn("h-2.5 w-2.5 shrink-0 rounded-[3px]", g.dot)} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <b>{row.title}</b>
                    {row.sub && <span className="text-[13px] text-ink-mute">{row.sub}</span>}
                  </span>
                  <span className="text-green">{forwardArrow(locale)}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
        {groups.length === 0 && !loading && (
          <div className="rounded-3xl bg-white p-10 text-center">
            <b className="font-display text-[26px]">{t("emptyTitle", { q: term })}</b>
            <p className="mt-2 text-ink-mute">{t("emptyText")}</p>
          </div>
        )}
        {groups.length === 0 && loading && <p className="text-center text-ink-mute">{t("loading")}</p>}
      </section>
    </>
  );
}
