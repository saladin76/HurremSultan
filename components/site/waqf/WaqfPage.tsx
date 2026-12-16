import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { MinbarProject } from "@/lib/minbar/projects";
import { miaPath } from "@/lib/minbar/routes";
import type { SitePageFaq } from "@/lib/minbar/site-pages";
import { sitePartnerName } from "@/lib/site-config";
import { getSiteIdentity } from "@/lib/site-pages/service";
import { cn } from "@/lib/utils";
import Faq from "../Faq";
import { PARTNER_LOGO } from "../images";
import SitePage from "../SitePage";
import WaqfDesigner from "./WaqfDesigner";
import WaqfTimeline from "./WaqfTimeline";

/** Seats on the illustrative waqf circle: 12, the first 7 taken. */
const SEATS = 12;

type Status = "working" | "raising" | "preparing";

/** A registry row's state: goal reached = working, money in = raising, else preparing. */
function statusOf(p: MinbarProject): Status {
  if (p.goal != null && p.goal > 0 && p.raised >= p.goal) return "working";
  return p.raised > 0 ? "raising" : "preparing";
}

const STATUS_CLASS: Record<Status, string> = {
  working: "bg-green-mint text-green",
  raising: "bg-pink-blush text-pink-deep",
  preparing: "bg-ivory-rule text-ink-mute",
};
const STATUS_KEY = { working: "statusWorking", raising: "statusRaising", preparing: "statusPreparing" } as const;

/**
 * Waqf, built from the approved design (`components/pages/waqf.tsx`).
 *
 *  - hero + timeline: brand copy; the 2022 node quotes the registry from the site identity;
 *  - designer (`#build`): the site's waqf purposes and share price (`lib/minbar/waqf.ts`);
 *  - waqf circle: the design's own illustrative example (circles are not built yet), both
 *    buttons lead to the ambassador section of "She is the support";
 *  - registry: the campaigns of the category bound to the waqf page (hidden when none);
 *  - FAQ: the dashboard FAQs filed under `waqf`, else the design's questions.
 */
export default async function WaqfPage({ locale, donorName, projects, faqs }: { locale: string; donorName: string | null; projects: MinbarProject[]; faqs: SitePageFaq[] }) {
  const t = await getTranslations({ locale, namespace: "sitePages.waqf" });
  const identity = await getSiteIdentity();
  const initials = t("circleInitials").split("|");
  const circleHref = `${miaPath("sheIsTheSupport", locale)}#ambassador`;
  const faqItems = faqs.length ? faqs : [1, 2, 3].map((i) => ({ q: t(`faqQ${i}`), a: t(`faqA${i}`) }));

  return (
    <SitePage>
      <WaqfTimeline registry={identity.legal.registryNumber} gazette={identity.legal.gazette} />

      <WaqfDesigner donorName={donorName} />

      <section className="relative mt-20 overflow-hidden bg-pink-blush md:mt-[110px]">
        <div className="site-container grid grid-cols-1 items-center gap-12 py-14 md:grid-cols-2 md:py-20">
          <div className="relative mx-auto aspect-square w-full max-w-[440px]">
            <svg viewBox="0 0 440 440" className="absolute inset-0" role="img" aria-label={t("circleAria")}>
              <circle cx="220" cy="220" r="170" fill="none" className="stroke-white" strokeWidth="26" />
              <circle cx="220" cy="220" r="170" fill="none" className="stroke-pink" strokeWidth="26" strokeLinecap="round" strokeDasharray="662 1068" transform="rotate(-90 220 220)" />
            </svg>
            {Array.from({ length: SEATS }, (_, i) => {
              const c = initials[i] ?? "";
              const a = (i / SEATS) * 2 * Math.PI - Math.PI / 2;
              const x = 50 + 38.6 * Math.cos(a);
              const y = 50 + 38.6 * Math.sin(a);
              return (
                <span
                  key={i}
                  aria-hidden
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className={cn(
                    "absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-display text-base font-extrabold sm:h-[46px] sm:w-[46px] sm:text-lg",
                    c ? "border-[3px] border-pink-blush bg-pink text-white" : "border-2 border-dashed border-pink-line bg-white text-pink"
                  )}
                >
                  {c || "+"}
                </span>
              );
            })}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <b className="font-display text-[clamp(44px,8vw,64px)] leading-none text-pink-deep">{t("circlePercent")}</b>
              <span className="text-[15px]">{t("circleCount")}</span>
              <span className="text-[13px] text-ink-mute">{t("circleExample")}</span>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <Image src={PARTNER_LOGO.src} alt={sitePartnerName(locale)} width={PARTNER_LOGO.width} height={PARTNER_LOGO.height} className="h-20 w-auto self-start" />
            <span className="font-bold text-pink-deep">{t("circleKicker")}</span>
            <h2 className="text-[clamp(34px,4.2vw,50px)] font-bold leading-[1.05]">{t("circleTitle")}</h2>
            <p className="text-[17px] leading-[1.85]">{t("circleText")}</p>
            <div className="flex flex-wrap gap-2.5">
              <Link href={circleHref} className="rounded-full bg-pink px-7 py-4 font-bold text-white">
                {t("circleStart")}
              </Link>
              <Link href={circleHref} className="rounded-full border border-pink px-6 py-4 text-pink-deep">
                {t("circleJoin")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {projects.length > 0 ? (
        <section className="site-container mt-20 md:mt-[110px]">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-bold text-pink">{t("registryKicker")}</span>
              <h2 className="mt-1.5 text-[clamp(34px,4vw,48px)] font-bold">{t("registryTitle")}</h2>
            </div>
          </div>
          <div className="overflow-hidden rounded-[26px] border border-ivory-line bg-white">
            <div className="hidden grid-cols-[70px_1.6fr_1fr_1fr_1.2fr] bg-ivory px-6 py-3.5 text-sm text-ink-mute md:grid">
              <span>{t("colNumber")}</span>
              <span>{t("colWaqf")}</span>
              <span>{t("colPlace")}</span>
              <span>{t("colStatus")}</span>
              <span>{t("colProgress")}</span>
            </div>
            {projects.map((p, i) => {
              const status = statusOf(p);
              const pct = p.goal != null && p.goal > 0 ? Math.min(100, Math.round((p.raised / p.goal) * 100)) : null;
              return (
                <Link
                  key={p.id}
                  href={miaPath("projectDetail", locale, p.slug)}
                  className="grid grid-cols-[48px_1fr] items-center gap-x-3 gap-y-2 border-t border-ivory-rule px-5 py-4 first:border-0 hover:bg-ivory md:grid-cols-[70px_1.6fr_1fr_1fr_1.2fr] md:px-6"
                >
                  <b className="row-span-3 font-display text-[26px] text-gold md:row-span-1">{String(i + 1).padStart(2, "0")}</b>
                  <span className="flex items-center gap-3">
                    {p.image ? (
                      /* eslint-disable-next-line @next/next/no-img-element -- covers are arbitrary CMS URLs, not a known-host set */
                      <img src={p.image} alt="" width={56} height={44} loading="lazy" className="h-11 w-14 shrink-0 rounded-[10px] object-cover" />
                    ) : (
                      <span aria-hidden className="h-11 w-14 shrink-0 rounded-[10px] bg-ivory-rule" />
                    )}
                    <b className="font-display text-[19px]">{p.title}</b>
                  </span>
                  <span className="text-ink-body">{p.regionLabel ?? ""}</span>
                  <span className={cn("justify-self-start rounded-full px-3 py-1 text-[13px] font-bold", STATUS_CLASS[status])}>{t(STATUS_KEY[status])}</span>
                  <span className="col-start-2 flex items-center gap-2.5 md:col-start-auto">
                    {pct != null ? (
                      <span className="h-[7px] flex-1 rounded-full bg-ivory-rule">
                        <span className={cn("block h-full rounded-full", pct >= 100 ? "bg-green" : "bg-pink")} style={{ width: `${pct}%` }} />
                      </span>
                    ) : (
                      <span className="flex-1" />
                    )}
                    <span className="w-12 text-sm text-ink-mute">{pct != null ? `${pct}%` : "—"}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="site-container mt-20 grid grid-cols-1 gap-8 md:mt-[110px] md:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-3.5">
          <h2 className="text-[clamp(32px,3.6vw,44px)] font-bold leading-[1.1]">{t("beforeTitle")}</h2>
          <p className="leading-[1.8] text-ink-body">
            {t.rich("beforeText", {
              link: (chunks) => (
                <Link href={miaPath("zakatCalculator", locale)} className="font-bold text-green">
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </div>
        <Faq items={faqItems} />
      </section>
    </SitePage>
  );
}
