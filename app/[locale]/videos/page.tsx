import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { listVideos } from "@/lib/minbar/cms";
import SitePage from "@/components/site/SitePage";
import VideoGrid from "@/components/site/videos/VideoGrid";
import { videoCards } from "@/components/site/videos/video-cards";

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ type?: string | string[] }>;
}

/** The tabs, in order; `all` shows every type together. */
const TABS = [
  { key: "all", type: undefined },
  { key: "achievements", type: "ACHIEVEMENT" },
  { key: "endorsements", type: "ENDORSEMENT" },
  { key: "field", type: "FIELD" },
  { key: "events", type: "EVENT" },
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sitePages.videos" });
  return buildManagedPageMetadata("videos", locale, { title: t("metaTitle"), description: t("metaDescription"), path: "/videos" });
}

/**
 * Videos (checklist item 68): every published video of the dashboard's video library,
 * by type. The tabs are links (`?type=achievements`), so each list has its own URL and is
 * in the first HTML. A tab with no videos in this language is not shown.
 */
export default async function VideosPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!(SUPPORTED_LOCALES as readonly string[]).includes(locale)) notFound();
  const query = (await searchParams).type;
  const [t, all] = await Promise.all([getTranslations({ locale, namespace: "sitePages.videos" }), listVideos(locale)]);
  const cards = new Map(TABS.map((tab) => [tab.key, videoCards(tab.type ? all.filter((v) => v.type === tab.type) : all)]));
  const tabs = TABS.filter((tab) => (cards.get(tab.key)?.length ?? 0) > 0);
  const current = tabs.find((tab) => tab.key === query) ?? tabs[0];
  const videos = current ? cards.get(current.key) ?? [] : [];

  return (
    <SitePage>
      <section className="site-container pb-16 pt-10 md:pb-24 md:pt-16">
        <h1 className="font-display text-[clamp(40px,5vw,60px)] font-bold leading-tight text-green">{t("title")}</h1>
        <p className="mt-3 max-w-[62ch] text-[18px] leading-[1.8] text-ink-body">{t("lead")}</p>
        {tabs.length > 1 ? (
          <nav aria-label={t("tabsLabel")} className="mt-8 flex flex-wrap gap-2.5">
            {tabs.map((tab) => {
              const active = tab.key === current?.key;
              return (
                <Link
                  key={tab.key}
                  href={tab.key === "all" ? `/${locale}/videos` : `/${locale}/videos?type=${tab.key}`}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full border px-5 py-2.5 text-[16px] ${active ? "border-green bg-green text-white" : "border-ivory-line bg-white text-ink"}`}
                >
                  {t(`tabs.${tab.key}`)} <span className={active ? "text-white/80" : "text-ink-mute"}>· {cards.get(tab.key)?.length ?? 0}</span>
                </Link>
              );
            })}
          </nav>
        ) : null}
        <div className="mt-8">
          {videos.length ? <VideoGrid videos={videos} watchLabel={t("watch")} /> : <p className="rounded-[22px] bg-white p-8 text-center text-ink-mute shadow-card">{t("empty")}</p>}
        </div>
      </section>
    </SitePage>
  );
}
