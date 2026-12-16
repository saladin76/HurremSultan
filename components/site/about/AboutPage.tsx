import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { CmsDocument } from "@/lib/minbar/cms";
import { miaPath } from "@/lib/minbar/routes";
import { siteName, sitePartnerName, siteTagline } from "@/lib/site-config";
import { getSiteIdentity, sitePageImages } from "@/lib/site-pages/service";
import Faq from "../Faq";
import { PARTNER_LOGO } from "../images";
import SitePage, { forwardArrow } from "../SitePage";

const GOALS = ["g1", "g2", "g3", "g4", "g5", "g6"] as const;
const VALUES = ["v1", "v2", "v3", "v4", "v5"] as const;
const TRAITS = ["t1", "t2", "t3", "t4"] as const;
const RIGHTS = ["r1", "r2", "r3", "r4", "r5", "r6"] as const;

/**
 * The design's concentric "circles of influence", outermost first. The design paints the
 * third ring `#CFE8E1`, which has no token: `green-line` (#C4DCD6) is the nearest.
 */
const RINGS = [
  { key: "world", className: "bg-ivory text-ink-mute" },
  { key: "city", className: "bg-green-mint text-teal" },
  { key: "neighbourhood", className: "bg-green-line text-green-dark" },
  { key: "family", className: "bg-pink-blush text-pink-deep" },
  { key: "household", className: "bg-pink text-white" },
] as const;

/**
 * About us, built from the approved design (`app/[locale]/about-us/page.tsx`).
 *
 * Brand copy comes from messages; the registry number and gazette from the site identity (`/dashboard/site-pages/identity`);
 * the catalogue from the dashboard's booklets (`/dashboard/booklets`); the bank-accounts link
 * shows only when accounts are published to this locale.
 */
export default async function AboutPage({
  locale,
  booklets,
  hasBanks,
}: {
  locale: string;
  booklets: readonly CmsDocument[];
  hasBanks: boolean;
}) {
  const t = await getTranslations({ locale, namespace: "sitePages.about" });
  const name = siteName(locale);
  const [identity, images] = await Promise.all([getSiteIdentity(), sitePageImages("about")]);
  const video = identity.media.aboutVideo;
  const { registryNumber, gazette } = identity.legal;
  const [gazetteDate, gazetteNumber] = gazette.split("·").map((s) => s.trim());
  const rights = RIGHTS.map((k, i) => ({ q: `0${i + 1} · ${t(`rights.${k}Title`)}`, a: t(`rights.${k}Text`) }));
  const [catalogue, ...moreBooklets] = booklets;
  const blueChip = "rounded-full bg-blue-soft px-4 py-2 font-bold text-blue";

  return (
    <SitePage>
      <section className="relative overflow-hidden bg-pink-blush">
        <svg aria-hidden viewBox="0 0 1440 520" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 450 C 360 330, 760 520, 1440 380" fill="none" className="stroke-pink" strokeOpacity=".35" strokeWidth="2.5" />
          <path d="M0 490 C 420 380, 900 540, 1440 420" fill="none" className="stroke-green-mid" strokeOpacity=".3" strokeWidth="2.5" />
        </svg>
        <div className="site-container relative grid grid-cols-1 items-center gap-10 pb-12 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-[72px] md:pt-20">
          <div className="flex flex-col gap-4">
            <span className="font-bold text-pink-deep">
              {t("kicker")} · {siteTagline(locale)}
            </span>
            <h1 className="text-[clamp(46px,6.5vw,88px)] font-extrabold leading-[.98]">
              {t("titleLine1")}
              <br />
              <span className="text-pink">{t("titleHighlight")}</span> {t("titleLine2")}
            </h1>
            <p className="max-w-[560px] text-[clamp(16px,1.5vw,19px)] leading-[1.85] text-pink-ink">{t("lead", { name })}</p>
            <div className="flex flex-wrap gap-2.5">
              {video ? (
                <a href={video} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 font-bold text-pink-deep">
                  <svg width="18" height="18" viewBox="0 0 24 24" className="fill-pink" aria-hidden>
                    <path d="M7 5v14l12-7z" />
                  </svg>
                  {t("videoButton")}
                </a>
              ) : null}
              <Link href={miaPath("projects", locale)} className="rounded-full bg-pink px-6 py-3.5 font-bold text-white">
                {t("projectsButton")}
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative aspect-square w-[min(100%,440px)]">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-pink-line" />
              <div className="absolute inset-[12%] overflow-hidden rounded-full border-[10px] border-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] shadow-pink-deep/20">
                <Image src={images.hero} alt="" fill sizes="440px" className="object-cover" priority />
              </div>
              <span className="absolute bottom-[4%] end-0 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-card">
                <Image src={PARTNER_LOGO.src} alt={sitePartnerName(locale)} width={PARTNER_LOGO.width} height={PARTNER_LOGO.height} className="h-11 w-auto" />
                <b className="font-display text-lg text-pink">{t("hashtag")}</b>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="site-section site-container scroll-mt-24">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="flex flex-col gap-2.5 rounded-[28px] bg-navy p-7 text-white md:p-9">
            <span className="font-bold text-gold-soft">{t("visionLabel")}</span>
            <p className="font-display text-[clamp(30px,3.6vw,46px)] leading-[1.15]">{t("vision")}</p>
            <div className="my-2.5 h-[3px] w-[60px] bg-pink" />
            <span className="font-bold text-gold-soft">{t("missionLabel")}</span>
            <p className="text-[17px] leading-[1.85] text-navy-soft">{t("mission")}</p>
          </div>
          <div className="flex flex-col gap-3.5 rounded-3xl bg-white p-6 md:p-7">
            <b className="font-display text-[26px]">{t("valuesTitle")}</b>
            <div className="flex flex-wrap gap-2">
              {VALUES.map((k) => (
                <span key={k} className="rounded-full bg-green-mint px-4 py-2 font-bold text-green">
                  {t(`values.${k}`)}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5 rounded-3xl bg-white p-6 md:p-7">
            <b className="font-display text-[26px]">{t("goalsTitle")}</b>
            {GOALS.map((k, i) => (
              <div key={k} className="flex items-baseline gap-3 text-[15px] leading-relaxed">
                <b className="min-w-[26px] font-display text-xl text-pink">0{i + 1}</b>
                <span>{t(`goals.${k}`)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-container grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-3.5">
          <span className="font-bold text-pink">{t("whyKicker")}</span>
          <h2 className="text-[clamp(34px,4.2vw,52px)] font-bold leading-[1.08]">{t("whyTitle")}</h2>
          <p className="text-[17px] leading-[1.85] text-ink-body">{t("whyText")}</p>
          <div className="mt-1.5 grid grid-cols-2 gap-3">
            {TRAITS.map((k) => (
              <div key={k} className="rounded-3xl bg-white p-[18px]">
                <b className="font-display text-xl">{t(`traits.${k}Title`)}</b>
                <div className="mt-1 text-[13px] text-ink-mute">{t(`traits.${k}Text`)}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center" aria-hidden>
          <div className="relative aspect-square w-[min(100%,480px)]">
            {RINGS.map((ring, i) => {
              const inner = i === RINGS.length - 1;
              return (
                <div key={ring.key} className={`absolute flex justify-center rounded-full border border-navy/10 ${ring.className}`} style={{ inset: `${i * 10}%` }}>
                  <span className="font-display font-extrabold" style={{ marginTop: inner ? "42%" : "3.2%", fontSize: inner ? 22 : 17 }}>
                    {t(`rings.${ring.key}`)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="site-section site-container">
        <div className="grid grid-cols-1 items-center gap-6 rounded-[32px] bg-green-mint p-6 md:grid-cols-[1.3fr_1fr] md:p-12">
          <div className="flex flex-col gap-3">
            <span className="font-bold text-green">{t("roleKicker")}</span>
            <h2 className="text-[clamp(30px,3.6vw,44px)] font-bold leading-[1.1]">{t("roleTitle")}</h2>
            <p className="leading-[1.85] text-ink-body">{t("roleText")}</p>
          </div>
          <Link href={miaPath("waqf", locale)} className="flex items-center gap-4 rounded-3xl bg-white p-6">
            <b className="font-display text-[clamp(48px,6vw,72px)] leading-none text-gold">{t("roleYear")}</b>
            <span className="flex flex-col gap-1">
              <b className="font-display text-[22px]">{t("roleCardTitle")}</b>
              <span className="text-sm text-ink-mute">
                {t("roleCardText")} {forwardArrow(locale)}
              </span>
            </span>
          </Link>
        </div>
      </section>

      <section id="rights" className="site-section site-container scroll-mt-24">
        <h2 className="text-[clamp(32px,4vw,46px)] font-bold">{t("rightsTitle")}</h2>
        <div className="mb-6 mt-2.5 h-1 w-14 rounded bg-pink" />
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Faq items={rights.slice(0, 3)} />
          <Faq defaultOpen={-1} items={rights.slice(3)} />
        </div>
      </section>

      <section className="site-section site-container grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-2.5 rounded-3xl border-2 border-gold-soft bg-white p-6 md:p-7">
          <span className="text-sm font-bold text-gold-ink">{t("regLabel")}</span>
          <b dir="ltr" className="self-start font-display text-[52px] leading-none">
            {registryNumber}
          </b>
          <span className="text-[15px] leading-[1.75] text-ink-body">
            {gazetteDate && gazetteNumber ? t("regText", { date: gazetteDate, number: gazetteNumber }) : t("regTextShort")}
          </span>
        </div>

        <div className="flex flex-col gap-2.5 rounded-3xl bg-white p-6 md:p-7">
          <span className="text-sm font-bold text-green">{t("docsLabel")}</span>
          <b className="font-display text-[26px]">{catalogue?.title || t("docsTitle", { name })}</b>
          <span className="text-[15px] text-ink-body">{catalogue?.description || t("docsText")}</span>
          {moreBooklets.some((b) => b.fileUrl) ? (
            <ul className="flex flex-col gap-1 text-sm">
              {moreBooklets
                .filter((b) => b.fileUrl)
                .map((b) => (
                  <li key={b.id}>
                    <a href={b.fileUrl} target="_blank" rel="noreferrer" className="font-bold text-green">
                      {b.title} {forwardArrow(locale)}
                    </a>
                  </li>
                ))}
            </ul>
          ) : null}
          {catalogue?.fileUrl ? (
            <a href={catalogue.fileUrl} target="_blank" rel="noreferrer" className="mt-auto self-start rounded-full bg-green px-5 py-2.5 font-bold text-white">
              {t("docsButton")}
            </a>
          ) : null}
        </div>

        <div className="flex flex-col gap-2.5 rounded-3xl bg-white p-6 md:p-7">
          <span className="text-sm font-bold text-blue">{t("transparencyLabel")}</span>
          <b className="font-display text-[26px]">{t("transparencyTitle")}</b>
          <span className="text-[15px] text-ink-body">{t("transparencyText")}</span>
          <div className="mt-auto flex flex-wrap gap-2">
            {hasBanks ? (
              <Link href={miaPath("bankAccounts", locale)} className={blueChip}>
                {t("banksLink")}
              </Link>
            ) : null}
            <Link href={`${miaPath("news", locale)}?tab=reports`} className={blueChip}>
              {t("reportsLink")}
            </Link>
            <Link href={miaPath("about", locale, "board")} className={blueChip}>
              {t("boardLink")}
            </Link>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
