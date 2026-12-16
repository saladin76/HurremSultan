import "server-only";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { miaPath } from "@/lib/minbar/routes";
import type { MinbarCategory } from "@/lib/minbar/categories";
import type { MinbarProject } from "@/lib/minbar/projects";
import type { CmsVideo } from "@/lib/minbar/cms";
import VideoGrid from "../videos/VideoGrid";
import { videoCards } from "../videos/video-cards";
import type { HomeSectionId } from "@/lib/minbar/home-layout";
import { getGiveScene, getPublicAmbassadors, getSiteIdentity, sitePageImages } from "@/lib/site-pages/service";
import { SCENE_ITEMS } from "@/lib/site-pages/give-scene";
import GiveScene, { type GiveSceneItem, type GiveSceneLabels } from "./GiveScene";
import { localizedText } from "@/lib/site-pages/ambassadors";
import { publicGiftSettings } from "@/lib/minbar/gift-settings-service";
import { WORLD_MAP_HEIGHT, WORLD_MAP_ORIGIN, WORLD_MAP_SHAPES, WORLD_MAP_WIDTH } from "@/lib/site/world-map";
import { PARTNER_LOGO } from "../images";
import SitePage, { forwardArrow } from "../SitePage";
import CountUp from "./CountUp";
import SiteProjectCard from "./SiteProjectCard";
import UrgentAppeal from "./UrgentAppeal";
import WorkMap, { type WorkMapCountry } from "./WorkMap";
import ZakatMini from "./ZakatMini";

/** The homepage data these sections draw on (read once, cached, by the page). */
export interface HomeSiteData {
  appeal: MinbarProject[];
  appealPicked: boolean;
  campaigns: MinbarProject[];
  /** Every published project, for the map's per-country lists. */
  projects: MinbarProject[];
  /** Every active category, for the map. */
  categories: MinbarCategory[];
  /** The homepage layout's achievement videos. */
  achievements: CmsVideo[];
  /** Categories bound to a site page (`Category.pageTemplate`), by template. */
  templateCategories: { zakat: string | null; sheIsTheSupport: string | null };
}

/** Intl calls the State of Palestine "Palestinian Territories"; the foundation names it Palestine. */
const COUNTRY_NAME_OVERRIDES: Record<string, Record<string, string>> = {
  PS: { ar: "فلسطين", en: "Palestine", tr: "Filistin", fr: "Palestine", de: "Palästina", es: "Palestina", id: "Palestina", pt: "Palestina", ur: "فلسطین" },
};

function countryName(code: string, locale: string): string {
  const override = COUNTRY_NAME_OVERRIDES[code]?.[locale];
  if (override) return override;
  try {
    return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

/** One entry per country: its categories' published projects together, newest list order kept. */
export function workMapCountries(locale: string, categories: MinbarCategory[], projects: MinbarProject[]): WorkMapCountry[] {
  const byCode = new Map<string, MinbarCategory[]>();
  for (const category of categories) {
    const code = category.countryCode;
    if (!code || !WORLD_MAP_SHAPES[code]) continue;
    byCode.set(code, [...(byCode.get(code) ?? []), category]);
  }
  return [...byCode.entries()].map(([code, group]) => {
    const ids = new Set(group.map((c) => c.id));
    const own = projects.filter((p) => p.categories.some((c) => ids.has(c.id)));
    const shape = WORLD_MAP_SHAPES[code];
    return {
      code,
      name: countryName(code, locale),
      d: shape.d,
      at: shape.at,
      count: own.length,
      href: group[0].href,
      projects: own.slice(0, 3).map((p) => ({ slug: p.slug, title: p.title, image: p.image, href: miaPath("projectDetail", locale, p.slug) })),
    };
  });
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-green">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function SectionHeading({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-[clamp(30px,3.6vw,44px)] font-bold leading-tight">{title}</h2>
        {sub ? <p className="max-w-[60ch] text-[17px] text-ink-body">{sub}</p> : null}
      </div>
      {action}
    </div>
  );
}

/**
 * The approved demo's home sections (checklist items 55–62), rendered on the server and
 * handed to the client `HomePage` by section id. Copy is `sitePages.home` (editable at
 * /dashboard/site-pages/home); figures and legal facts come from the site identity; the
 * projects are the homepage layout's picks. A section with nothing real to show renders
 * nothing.
 */
export async function homeSiteSections(
  locale: string,
  data: HomeSiteData,
  visible: readonly HomeSectionId[],
): Promise<Partial<Record<HomeSectionId, ReactNode>>> {
  const sections = await buildSections(locale, data);
  return Object.fromEntries(Object.entries(sections).filter(([id]) => visible.includes(id as HomeSectionId)));
}

async function buildSections(locale: string, data: HomeSiteData): Promise<Partial<Record<HomeSectionId, ReactNode>>> {
  const [t, nav, identity, images, ambassadors, gift, scene] = await Promise.all([
    getTranslations({ locale, namespace: "sitePages.home" }),
    getTranslations({ locale, namespace: "navigation" }),
    getSiteIdentity(),
    sitePageImages("home"),
    getPublicAmbassadors(),
    publicGiftSettings().catch(() => ({ enabled: false })),
    getGiveScene(),
  ]);
  const arrow = forwardArrow(locale);
  const achievementCards = videoCards(data.achievements).slice(0, 4);
  const mapCountries = workMapCountries(locale, data.categories, data.projects);
  const zakatCategory = data.templateCategories.zakat ? data.categories.find((c) => c.id === data.templateCategories.zakat) ?? null : null;
  const hisanadTitle = nav("sheIsTheSupport");

  /* Trust: only what can be shown to be true (checklist item 56). */
  const trust = [
    t("trust.secure"),
    t("trust.receipt"),
    identity.legal.registryNumber ? t("trust.registry", { number: identity.legal.registryNumber }) : null,
    identity.legal.foundedYear ? t("trust.founded", { year: identity.legal.foundedYear }) : null,
  ].filter((x): x is string => Boolean(x));

  const impactValue = (raw: string) => (raw && Number(raw) > 0 ? Number(raw) : null);
  const impact = [
    { key: "beneficiaries", value: impactValue(identity.impact.beneficiaries) },
    { key: "wells", value: impactValue(identity.impact.wells) },
    { key: "mosques", value: impactValue(identity.impact.mosques) },
    { key: "countries", value: impactValue(identity.impact.countries) ?? (mapCountries.length || null) },
  ].filter((s): s is { key: string; value: number } => s.value !== null);

  const appeal = data.appeal[0];
  const cardLabels = {
    donate: t("campaigns.donate"),
    added: t("campaigns.added"),
    openGoal: t("campaigns.openGoal"),
  };

  /* The scene's items: only those tied to a published project. A shares campaign is sold by
     the share, so its amount must buy a whole number of shares (5$ a mushaf → 10$ = 2). */
  const projectsById = new Map(data.projects.map((p) => [p.id, p]));
  const sceneItems: GiveSceneItem[] = SCENE_ITEMS.flatMap((id) => {
    const project = projectsById.get(scene[id].campaignId), amount = scene[id].amount;
    if (!project || !(amount > 0)) return [];
    const item = { id, amount, projectSlug: project.slug, projectTitle: project.title };
    if (!project.shares) return [item];
    const shares = amount / project.shares.priceUSD;
    return Number.isInteger(shares) && shares > 0 ? [{ ...item, shares }] : [];
  });
  const sceneRaw = (key: string) => t.raw(`scene.${key}`) as string;

  const doors = [
    { href: miaPath("zakatCalculator", locale), cls: "bg-green-mint", title: "text-green", name: t("doors.zakatTitle"), text: t("doors.zakatText") },
    { href: miaPath("waqf", locale), cls: "bg-gold-cream", title: "text-gold-ink", name: t("doors.waqfTitle"), text: t("doors.waqfText") },
    { href: miaPath("sheIsTheSupport", locale), cls: "bg-pink-blush", title: "text-pink", name: hisanadTitle, text: t("doors.hisanadText") },
  ];

  return {
    trust: (
      <SitePage>
        <section className="site-container relative z-[1] mt-5" aria-label={t("trust.label")}>
          <ul className="m-0 hidden list-none flex-wrap justify-around gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-medium shadow-[0_8px_30px_rgba(23,62,72,.08)] md:flex">
            {trust.map((x) => <li key={x} className="flex items-center gap-2"><Check />{x}</li>)}
          </ul>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-2 p-0 text-[13px] md:hidden">
            {trust.map((x) => <li key={x} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5"><Check />{x}</li>)}
          </ul>
        </section>
      </SitePage>
    ),

    appeal: appeal ? (
      <SitePage>
        <UrgentAppeal
          project={appeal}
          picked={data.appealPicked}
          labels={{
            kicker: data.appealPicked ? t("appeal.urgent") : t("appeal.nearGoal"),
            raised: t("appeal.raised"),
            of: t.raw("appeal.of") as string,
            amounts: t("appeal.amounts"),
            other: t("appeal.other"),
            donate: t("appeal.donate"),
            addToCart: t("appeal.addToCart"),
            added: t("appeal.added"),
            more: t("appeal.more"),
          }}
        />
      </SitePage>
    ) : null,

    campaigns: data.campaigns.length ? (
      <SitePage>
        <section className="site-container mt-14 md:mt-[104px]" aria-labelledby="home-campaigns-title">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 id="home-campaigns-title" className="font-display text-[clamp(30px,3.6vw,44px)] font-bold leading-tight">{t("campaigns.title")}</h2>
            <Link href={miaPath("projects", locale)} className="font-bold text-green">{t("campaigns.all")} {arrow}</Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.campaigns.map((project) => (
              <SiteProjectCard
                key={project.id}
                project={project}
                partnerCategoryId={data.templateCategories.sheIsTheSupport}
                labels={{ ...cardLabels, addToCart: t.raw("campaigns.addToCart") as string, of: t.raw("campaigns.of") as string }}
              />
            ))}
          </div>
        </section>
      </SitePage>
    ) : null,

    impactNumbers: impact.length ? (
      <SitePage>
        <section className="site-container mt-14 md:mt-[104px]" aria-labelledby="home-impact-title">
          <div className="relative overflow-hidden rounded-[28px] bg-green">
            <Image src={images.impact} alt="" fill sizes="1240px" className="object-cover opacity-20" />
            <div className="relative grid grid-cols-2 gap-6 p-7 text-white md:grid-cols-4 md:p-14">
              <div className="col-span-2 mb-3 md:col-span-4">
                <h2 id="home-impact-title" className="font-display text-[clamp(30px,3.6vw,44px)] font-bold">{t("impact.title")}</h2>
                <p className="mt-2 text-[17px] text-green-mint">{t("impact.sub")}</p>
              </div>
              {impact.map((s) => (
                <div key={s.key}>
                  <div className="font-display text-[clamp(44px,5vw,64px)] font-extrabold leading-none"><CountUp value={s.value} locale={locale} /></div>
                  <div className="mt-2 text-green-mint">{t(`impact.${s.key}`)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SitePage>
    ) : null,

    zakatMini: (
      <SitePage>
        <ZakatMini
          href={miaPath("zakatCalculator", locale)}
          zakatCategory={zakatCategory ? { id: zakatCategory.id, name: zakatCategory.name } : null}
          labels={{
            title: t("zakat.title"),
            sub: t("zakat.sub"),
            cash: t("zakat.cash"),
            gold: t("zakat.gold"),
            result: t("zakat.result"),
            pay: t("zakat.pay"),
            full: t("zakat.full"),
            nisab: t("zakat.nisab"),
          }}
        />
      </SitePage>
    ),

    map: mapCountries.length ? (
      <SitePage>
        <section className="site-container mt-14 md:mt-[104px]" aria-labelledby="home-map-title">
          <div id="home-map-title"><SectionHeading title={t("map.title")} sub={t("map.sub")} /></div>
          <WorkMap
            width={WORLD_MAP_WIDTH}
            height={WORLD_MAP_HEIGHT}
            origin={WORLD_MAP_ORIGIN}
            countries={mapCountries}
            labels={{
              mapLabel: t("map.mapLabel"),
              origin: t("map.origin"),
              projects: t.raw("map.projects") as string,
              viewAll: t.raw("map.viewAll") as string,
              pause: t("map.pause"),
              play: t("map.play"),
              empty: t("map.empty"),
            }}
          />
        </section>
      </SitePage>
    ) : null,

    /* The gift page is off until the dashboard switches it on; no band pointing at a 404. */
    scene: sceneItems.length ? (
      <SitePage>
        <GiveScene
          items={sceneItems}
          labels={{
            title: t("scene.title"), text: t("scene.text"), child: t("scene.child"), village: t("scene.village"),
            items: Object.fromEntries(SCENE_ITEMS.map((id) => [id, t(`scene.items.${id}`)])) as GiveSceneLabels["items"],
            stage: sceneRaw("stage"), addStage: t("scene.addStage"), removeStage: t("scene.removeStage"), total: t("scene.total"),
            addToCart: t("scene.addToCart"), added: t("scene.added"), reset: t("scene.reset"), pickOne: t("scene.pickOne"),
            describe: sceneRaw("describe"), describeEmpty: t("scene.describeEmpty"), childDone: t("scene.childDone"), goesTo: t("scene.goesTo"),
          }}
        />
      </SitePage>
    ) : null,

    gift: gift.enabled ? (
      <SitePage>
        <section className="site-container mt-14 md:mt-[104px]" aria-labelledby="home-gift-title">
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-card md:grid-cols-2">
            <div className="relative min-h-[220px]">
              <Image src={images.gift} alt="" fill sizes="(max-width:768px) 100vw, 620px" className="object-cover" />
            </div>
            <div className="flex flex-col items-start gap-3 p-6 md:p-11">
              <span className="text-[15px] font-bold text-pink">{t("gift.kicker")}</span>
              <h2 id="home-gift-title" className="font-display text-[clamp(28px,3.2vw,38px)] font-bold leading-tight text-green">{t("gift.title")}</h2>
              <p className="text-[17px] leading-[1.8] text-ink-body">{t("gift.text")}</p>
              <Link href={`/${locale}/gift`} className="mt-2 inline-grid h-[52px] place-items-center rounded-full bg-green px-7 font-bold text-white hover:bg-green-dark">{t("gift.cta")}</Link>
            </div>
          </div>
        </section>
      </SitePage>
    ) : null,

    achievements: achievementCards.length ? (
      <SitePage>
        <section className="site-container mt-14 md:mt-[104px]" aria-labelledby="home-achievements-title">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 id="home-achievements-title" className="font-display text-[clamp(30px,3.6vw,44px)] font-bold leading-tight">{t("achievements.title")}</h2>
              <p className="max-w-[60ch] text-[17px] text-ink-body">{t("achievements.sub")}</p>
            </div>
            <Link href={`/${locale}/videos?type=achievements`} className="font-bold text-green">{t("achievements.all")} {arrow}</Link>
          </div>
          <VideoGrid videos={achievementCards} watchLabel={t("achievements.watch")} columns={achievementCards.length >= 4 ? 4 : 3} />
        </section>
      </SitePage>
    ) : null,

    /* Real ambassadors only (checklist item 69); none published, no section. */
    ambassadors: ambassadors.length ? (
      <SitePage>
        <section className="site-container mt-14 md:mt-[104px]" aria-labelledby="home-ambassadors-title">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 id="home-ambassadors-title" className="font-display text-[clamp(30px,3.6vw,44px)] font-bold leading-tight">{t("ambassadors.title")}</h2>
              <p className="max-w-[60ch] text-[17px] text-ink-body">{t("ambassadors.sub")}</p>
            </div>
            <Link href={`${miaPath("sheIsTheSupport", locale)}#ambassador`} className="rounded-full bg-pink px-6 py-3 font-bold text-white">{t("ambassadors.become")}</Link>
          </div>
          <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 md:grid-cols-4">
            {ambassadors.map((a) => {
              const role = localizedText(a.role, locale), quote = localizedText(a.quote, locale);
              return (
                <li key={a.id} className="flex flex-col items-center gap-2 rounded-[22px] bg-white p-5 text-center shadow-card">
                  <Image src={a.photo} alt="" width={240} height={240} className="h-[96px] w-[96px] rounded-full object-cover md:h-[120px] md:w-[120px]" />
                  <b className="font-display text-[20px] leading-tight">{a.name}</b>
                  {role ? <span className="text-sm text-ink-mute">{role}</span> : null}
                  {quote ? <p className="text-[15px] leading-relaxed text-ink-body">{locale === "ar" || locale === "fr" ? `«${quote}»` : `“${quote}”`}</p> : null}
                </li>
              );
            })}
          </ul>
        </section>
      </SitePage>
    ) : null,

    doors: (
      <SitePage>
        <section className="site-container mt-14 grid grid-cols-1 gap-4 md:mt-[104px] md:grid-cols-3">
          {doors.map((d) => (
            <Link key={d.href} href={d.href} className={`flex flex-col gap-1.5 rounded-[26px] p-7 ${d.cls}`}>
              <b className={`font-display text-[34px] ${d.title}`}>{d.name}</b>
              <span className="text-ink-body">{d.text} {arrow}</span>
            </Link>
          ))}
        </section>
      </SitePage>
    ),

    hisanad: (
      <SitePage>
        <section className="relative mt-14 overflow-hidden bg-pink-blush md:mt-[104px]" aria-labelledby="home-hisanad-title">
          <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-40 w-full">
            <path d="M0 150 C 360 40, 720 220, 1440 60" fill="none" className="stroke-pink" strokeOpacity=".35" strokeWidth="3" />
            <path d="M0 180 C 420 90, 860 230, 1440 110" fill="none" className="stroke-green" strokeOpacity=".3" strokeWidth="3" />
          </svg>
          <div className="site-container relative grid grid-cols-1 items-center gap-10 py-14 md:grid-cols-2 md:gap-14 md:py-20">
            <div className="flex flex-col gap-4">
              <Image src={PARTNER_LOGO.src} alt="" width={PARTNER_LOGO.width} height={PARTNER_LOGO.height} className="h-[90px] w-auto self-start md:h-[110px]" />
              <h2 id="home-hisanad-title" className="font-display text-[clamp(44px,5.4vw,64px)] font-bold leading-none text-pink">{hisanadTitle}</h2>
              <p className="text-[19px] leading-[1.8]">{t("hisanad.text")}</p>
              <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
                {[t("hisanad.chip1"), t("hisanad.chip2"), t("hisanad.chip3")].map((x) => <li key={x} className="rounded-full bg-white px-4 py-2 text-[15px]">{x}</li>)}
              </ul>
              <div className="mt-1.5 flex flex-wrap gap-3">
                <Link href={`${miaPath("sheIsTheSupport", locale)}#give`} className="rounded-full bg-pink px-7 py-3.5 font-bold text-white">{t("hisanad.cta")}</Link>
                <Link href={miaPath("sheIsTheSupport", locale)} className="rounded-full border border-pink px-6 py-3.5 text-pink-deep">{t("hisanad.more")}</Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image src={images.hisanadMain} alt="" width={600} height={600} className="row-span-2 h-[300px] w-full self-center rounded-3xl object-cover" />
              <Image src={images.hisanadSecond} alt="" width={600} height={400} className="h-[200px] w-full rounded-3xl object-cover" />
              <Image src={images.hisanadThird} alt="" width={600} height={400} className="h-[200px] w-full rounded-3xl object-cover object-[70%_50%]" />
            </div>
          </div>
        </section>
      </SitePage>
    ),
  };
}
