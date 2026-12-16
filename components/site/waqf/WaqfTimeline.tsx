"use client";

import { localeDirection } from "@/lib/locales";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/** The four milestones, their colour (as token classes) and their spot on the desktop curve (% from the start edge, % from the top). */
const NODES = [
  { key: "node0", text: "text-gold", border: "border-gold", pos: [88, 46] },
  { key: "node1", text: "text-green", border: "border-green", pos: [64, 62] },
  { key: "node2", text: "text-pink", border: "border-pink", pos: [36, 34] },
  { key: "node3", text: "text-blue", border: "border-blue", pos: [12, 52] },
] as const;

/**
 * Hero of the waqf page: the title and the 1552 → 2022 → today → ∞ timeline
 * (`components/pages/waqf.tsx`). A curve with positioned nodes on desktop, a vertical
 * list on mobile; the picked node's story shows below with the "design your waqf" anchor.
 */
export default function WaqfTimeline({ registry, gazette }: { registry: string; gazette: string }) {
  const t = useTranslations("sitePages.waqf");
  const rtl = localeDirection(useLocale()) === "rtl";
  const [node, setNode] = useState(2);
  const cur = NODES[node];

  return (
    <section className="site-container pt-10 md:pt-[76px]">
      <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-[1.2fr_1fr] md:gap-12">
        <h1 className="text-[clamp(56px,8vw,92px)] font-extrabold leading-[.95]">
          {t("titleLine1")}
          <br />
          <span className="text-green">{t("titleLine2")}</span>
        </h1>
        <p className="text-[clamp(17px,1.6vw,20px)] leading-[1.8] text-ink-body">{t("lead")}</p>
      </div>

      {/* timeline: a curve on desktop, a vertical line on mobile */}
      <div className="relative mt-10 hidden h-[250px] md:mt-14 md:block">
        <svg aria-hidden viewBox="0 0 1200 250" preserveAspectRatio="none" className={cn("absolute inset-0 h-full w-full", !rtl && "-scale-x-100")}>
          <path d="M1200 150 C 1000 60, 820 220, 600 130 S 200 40, 0 120" fill="none" className="stroke-green" strokeWidth="3" />
          <path d="M1200 160 C 1000 80, 820 240, 600 150 S 200 60, 0 140" fill="none" className="stroke-pink" strokeOpacity=".45" strokeWidth="2" />
        </svg>
        {NODES.map((x, i) => (
          <button
            key={x.key}
            type="button"
            onClick={() => setNode(i)}
            aria-pressed={i === node}
            style={{ insetInlineStart: `${x.pos[0]}%`, top: `${x.pos[1]}%` }}
            className={cn(
              "absolute flex -translate-y-1/2 flex-col items-center gap-1 rounded-[22px] px-[18px] py-3",
              rtl ? "translate-x-1/2" : "-translate-x-1/2",
              i === node ? cn("border-2 bg-white shadow-[0_10px_30px_rgba(23,62,72,.12)]", x.border) : "border border-ivory-line bg-ivory"
            )}
          >
            <b className={cn("font-display leading-none", x.text, i === node ? "text-[52px]" : "text-[34px]")}>{t(`${x.key}Year`)}</b>
            <span className="max-w-[16ch] text-center text-sm text-ink-body xl:max-w-none xl:whitespace-nowrap">{t(`${x.key}Label`)}</span>
          </button>
        ))}
      </div>
      <div className="relative mt-8 flex flex-col gap-3 border-s-[3px] border-green ps-5 md:hidden">
        {NODES.map((x, i) => (
          <button key={x.key} type="button" onClick={() => setNode(i)} aria-pressed={i === node} className={cn("flex items-center gap-3 rounded-2xl px-4 py-3 text-start", i === node ? "bg-white shadow-card" : "bg-transparent")}>
            <b className={cn("font-display text-3xl leading-none", x.text)}>{t(`${x.key}Year`)}</b>
            <span className="text-sm text-ink-body">{t(`${x.key}Label`)}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 items-center gap-4 rounded-[26px] bg-white p-6 md:grid-cols-[auto_1fr_auto] md:gap-7 md:px-8 md:py-7" aria-live="polite">
        <b className={cn("font-display text-[54px] leading-none", cur.text)}>{t(`${cur.key}Year`)}</b>
        <div className="flex flex-col gap-1.5">
          <b className="font-display text-2xl">{t(`${cur.key}Title`)}</b>
          <span className="leading-[1.8] text-ink-body">{t(`${cur.key}Text`, { registry, gazette })}</span>
        </div>
        <a href="#build" className="rounded-full bg-green px-7 py-4 text-center font-bold text-white">
          {t("buildCta")}
        </a>
      </div>
    </section>
  );
}
