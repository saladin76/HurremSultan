import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { miaPath } from "@/lib/minbar/routes";
import { sitePartnerName, siteName } from "@/lib/site-config";
import SitePage, { forwardArrow } from "../SitePage";
import { PARTNER_LOGO } from "../images";
import { sitePageImages } from "@/lib/site-pages/service";
import Personas, { type Persona } from "./Personas";
import AmbassadorRequest from "./AmbassadorRequest";

/** Locale slugs of the two blog posts the "women" cards link to; null when not published. */
export interface HerArticleSlugs {
  fatima: string | null;
  rahmah: string | null;
}

/**
 * #هي_السند, built from the approved design (`components/pages/hisanad.tsx`).
 *
 *  - Personas: the campaigns of the category bound to this page (see `Personas`).
 *  - Promises and "women who made an impact": static copy. A blog card links to its post
 *    only when that post is published.
 *  - Ambassadors: there is no self-service page builder; "create your page" sends a
 *    request to the inbox and staff create a referral page (see `AmbassadorRequest`).
 */
export default async function SheIsTheSupportPage({
  locale,
  personas,
  articles,
}: {
  locale: string;
  personas: Persona[];
  articles: HerArticleSlugs;
}) {
  const t = await getTranslations({ locale, namespace: "sitePages.sheIsTheSupport" });
  const images = await sitePageImages("sheIsTheSupport");
  const arrow = forwardArrow(locale);
  const ring = "absolute aspect-square overflow-hidden rounded-full border-white";

  const women = [
    { key: "fatima", href: articles.fatima ? miaPath("article", locale, articles.fatima) : null, more: t("women.readBlog") },
    { key: "hurrem", href: miaPath("waqf", locale), more: t("women.waqfStory") },
    { key: "rahmah", href: articles.rahmah ? miaPath("article", locale, articles.rahmah) : null, more: t("women.readBlog") },
  ] as const;

  return (
    <SitePage>
      <section className="relative overflow-hidden bg-pink-blush">
        <svg aria-hidden viewBox="0 0 1440 640" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 560 C 360 430, 760 640, 1440 470" fill="none" className="stroke-pink" strokeOpacity=".35" strokeWidth="2.5" />
          <path d="M0 600 C 420 480, 900 660, 1440 520" fill="none" className="stroke-green" strokeOpacity=".3" strokeWidth="2.5" />
        </svg>
        <div className="site-container relative grid grid-cols-1 items-center gap-10 pb-16 pt-10 md:pb-[88px] md:pt-[72px] lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col gap-5">
            <span className="flex items-center gap-2.5 font-bold text-pink-deep">
              <Image src={PARTNER_LOGO.src} alt="" width={PARTNER_LOGO.width} height={PARTNER_LOGO.height} className="h-11 w-auto" />
              {t("hero.kicker", { partner: sitePartnerName(locale), org: siteName(locale) })}
            </span>
            <h1 className="text-[clamp(76px,10vw,120px)] font-extrabold leading-[.9] text-pink">
              {t("hero.titleLine1")}
              <br />
              <span className="text-ink">{t("hero.titleLine2")}</span>
            </h1>
            <p className="font-display text-[clamp(24px,2.6vw,32px)] leading-[1.3]">
              {t("hero.taglineLine1")}
              <br />
              {t("hero.taglineLine2")}
            </p>
            <p className="max-w-[520px] text-lg leading-[1.8] text-pink-ink">{t("hero.lead")}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#who" className="rounded-full bg-pink px-8 py-4 text-[17px] font-bold text-white">
                {t("hero.ctaStand")}
              </a>
              <a href="#ambassador" className="rounded-full bg-white px-7 py-4 text-[17px] font-bold text-pink-deep">
                {t("hero.ctaAmbassador")}
              </a>
            </div>
          </div>
          {/* The photo cluster is a picture, not text: it keeps the design's placement in both directions. */}
          <div dir="ltr" className="relative mx-auto h-[360px] w-full max-w-[520px] md:h-[520px]">
            <div className={`${ring} left-[6%] top-0 w-[66%] border-[10px] shadow-[0_20px_50px_rgba(155,63,125,.25)]`}>
              <Image src={images.heroMain} alt="" fill sizes="360px" className="object-cover" priority />
            </div>
            <div className={`${ring} bottom-0 right-[2%] w-[56%] border-[10px] shadow-[0_20px_50px_rgba(155,63,125,.25)]`}>
              <Image src={images.heroSecond} alt="" fill sizes="300px" className="object-cover" />
            </div>
            <div className={`${ring} bottom-[8%] left-0 w-[32%] border-8 shadow-[0_20px_50px_rgba(155,63,125,.2)]`}>
              <Image src={images.heroThird} alt="" fill sizes="170px" className="object-cover object-[72%_50%]" />
            </div>
            <span dir="auto" className="absolute right-0 top-10 rounded-full bg-white px-5 py-2.5 font-display text-2xl font-bold text-pink shadow-card">
              {t("hero.hashtag")}
            </span>
          </div>
        </div>
      </section>

      <section id="who" className="site-container mt-14 scroll-mt-24 md:mt-24">
        <div className="mb-8 text-center">
          <h2 className="text-[clamp(36px,4.6vw,54px)] font-bold leading-[1.05]">{t("who.title")}</h2>
          <p className="mt-2.5 text-[17px] text-ink-body">{t("who.lead")}</p>
        </div>
        {personas.length > 0 ? (
          <Personas personas={personas} />
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-[32px] bg-white px-6 py-12 text-center">
            <span className="text-[17px] text-ink-body">{t("who.empty")}</span>
            <Link href={miaPath("projects", locale)} className="font-bold text-green">
              {t("who.emptyLink")} {arrow}
            </Link>
          </div>
        )}
      </section>

      <section className="site-container mt-14 md:mt-24">
        <h2 className="mb-5 text-[clamp(32px,3.6vw,44px)] font-bold">{t("promises.title")}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {([1, 2, 3, 4] as const).map((n) => (
            <div key={n} className="flex flex-col gap-2 rounded-3xl bg-white p-6">
              <b className="font-display text-[40px] leading-none text-pink">0{n}</b>
              <b className="font-display text-[22px]">{t(`promises.p${n}Title`)}</b>
              <span className="text-[15px] leading-[1.7] text-ink-body">{t(`promises.p${n}Text`)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="site-container mt-14 md:mt-24">
        <div className="relative flex flex-col gap-7 overflow-hidden rounded-[36px] bg-navy p-6 text-white md:p-[52px]">
          <svg aria-hidden viewBox="0 0 1200 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-40 w-full">
            <path d="M0 240 C 300 120, 700 300, 1200 160" fill="none" className="stroke-pink" strokeOpacity=".4" strokeWidth="2.5" />
          </svg>
          <div className="relative">
            <span className="font-bold text-gold-soft">{t("women.kicker")}</span>
            <h2 className="mt-1.5 text-[clamp(32px,3.8vw,46px)] font-bold">{t("women.title")}</h2>
          </div>
          <div className="relative grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {women.map((w) => {
              const body = (
                <>
                  <b className="font-display text-[56px] leading-none text-gold-soft">{t(`women.${w.key}Year`)}</b>
                  <b className="font-display text-2xl">{t(`women.${w.key}Name`)}</b>
                  <span className="text-[15px] leading-[1.75] text-navy-soft">{t(`women.${w.key}Text`)}</span>
                  {w.href && (
                    <span className="mt-auto text-sm text-pink-blush">
                      {w.more} {arrow}
                    </span>
                  )}
                </>
              );
              const box = "flex flex-col gap-2.5 rounded-3xl border border-white/15 bg-white/[.07] p-6";
              return w.href ? (
                <Link key={w.key} href={w.href} className={`${box} hover:bg-white/10`}>
                  {body}
                </Link>
              ) : (
                <div key={w.key} className={box}>
                  {body}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="ambassador" className="site-container mt-14 scroll-mt-24 md:mt-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <AmbassadorRequest
            waqfHref={miaPath("waqf", locale)}
            projects={personas.map((p) => ({ slug: p.project.slug, title: p.project.title }))}
          />
          <div className="flex flex-col gap-4 rounded-[28px] bg-white p-6 shadow-[0_16px_50px_rgba(23,62,72,.08)]">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-pink font-display text-2xl font-extrabold text-white">
                {t("ambassador.exampleInitial")}
              </span>
              <div className="flex-1">
                <b className="font-display text-[22px]">{t("ambassador.exampleName")}</b>
                <div className="text-[13px] text-ink-mute">{t("ambassador.exampleFor")}</div>
              </div>
              <span dir="auto" className="rounded-full bg-pink-blush px-3 py-1.5 text-[13px] font-bold text-pink-deep">
                {t("hero.hashtag")}
              </span>
            </div>
            <p className="rounded-2xl bg-ivory p-4 text-[15px] leading-[1.75] text-ink-body">{t("ambassador.exampleQuote")}</p>
            <div className="flex justify-between text-sm">
              <span>{t.rich("ambassador.exampleProgress", { b: (chunks) => <b className="font-display text-[22px]">{chunks}</b> })}</span>
              <span className="text-ink-mute">{t("ambassador.exampleDonors")}</span>
            </div>
            <div className="h-2 rounded-full bg-pink-blush">
              <div className="h-full w-[58%] rounded-full bg-pink" />
            </div>
            <div className="flex gap-2">
              <span className="flex-1 rounded-full bg-pink py-3 text-center font-bold text-white">{t("ambassador.exampleDonate")}</span>
              <span className="flex-1 rounded-full bg-ivory py-3 text-center">{t("ambassador.exampleShare")}</span>
            </div>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
