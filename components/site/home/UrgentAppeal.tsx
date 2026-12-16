"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLocale } from "next-intl";
import { miaPath } from "@/lib/minbar/routes";
import { digitsOnly } from "@/lib/minbar/numeric-input";
import type { MinbarProject } from "@/lib/minbar/projects";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { useQuickGive, type QuickGiveOption } from "./useQuickGive";
import { fill } from "./fill";

export interface UrgentAppealLabels {
  kicker: string;
  raised: string;
  /** "of {goal}" (raw message). */
  of: string;
  amounts: string;
  other: string;
  donate: string;
  addToCart: string;
  added: string;
  more: string;
}

/**
 * The urgent appeal (checklist item 57), from the design's `FeaturedDonate`.
 * An admin's pick reads «نداء عاجل» in red; the automatic choice, the open campaign
 * closest to its goal, reads «اقترب من هدفه» in green. One-time gifts only.
 */
export default function UrgentAppeal({ project, picked, labels }: { project: MinbarProject; picked: boolean; labels: UrgentAppealLabels }) {
  const locale = useLocale();
  const { format } = useMinbarMoney();
  const { options, custom, give, canTypeAmount } = useQuickGive(project, 3);
  const [index, setIndex] = useState(options.length > 1 ? 1 : 0);
  const [other, setOther] = useState("");
  const [added, setAdded] = useState(false);
  const [nudge, setNudge] = useState(false);
  const href = miaPath("projectDetail", locale, project.slug);
  const chosen: QuickGiveOption | null = other ? custom(Number(other)) : options[index] ?? null;
  const pct = project.goal && project.goal > 0 ? Math.min(100, Math.round((project.raised / project.goal) * 100)) : null;
  const tone = picked ? "text-danger" : "text-green";

  const act = (intent: "donate" | "cart", el: HTMLElement) => {
    const ok = give(chosen, intent, el);
    setNudge(!ok);
    if (ok && intent === "cart") setAdded(true);
  };

  return (
    <section className="site-container mt-14 md:mt-[72px]" aria-labelledby="home-appeal-title">
      <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_2px_20px_rgba(23,62,72,.06)] md:grid-cols-2">
        <div className="flex flex-col gap-4 p-6 md:p-11">
          <span className={`inline-flex items-center gap-2 text-[15px] font-bold ${tone}`}>
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${picked ? "bg-danger" : "bg-green"}`} />
            {labels.kicker}
          </span>
          <h2 id="home-appeal-title" className="font-display text-[clamp(30px,3.4vw,40px)] font-bold leading-[1.15] text-green">
            <Link href={href} className="hover:underline">{project.title}</Link>
          </h2>
          {project.text ? <p className="line-clamp-3 text-[17px] leading-[1.8] text-ink-body">{project.text}</p> : null}
          {pct !== null ? (
            <>
              <div className="flex flex-wrap justify-between gap-2 text-[15px]">
                <span><b className="text-[22px]">{format(project.raised)}</b> {labels.raised}</span>
                <span className="text-ink-mute">{fill(labels.of, locale, { goal: format(project.goal as number) })} · <span dir="ltr">{pct}%</span></span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-green-mint" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
                <div className={`h-full rounded-full ${picked ? "bg-danger" : "bg-gradient-to-l from-green to-green-mid"}`} style={{ width: `${pct}%` }} />
              </div>
            </>
          ) : null}
          <fieldset className="mt-1.5 min-w-0">
            <legend className="sr-only">{labels.amounts}</legend>
            <div className={`grid gap-2.5 ${canTypeAmount ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"} ${nudge ? "animate-pulse" : ""}`}>
              {options.map((option, i) => {
                const active = i === index && !other;
                return (
                  <button
                    key={option.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => { setIndex(i); setOther(""); setNudge(false); }}
                    className={`h-[52px] min-w-0 truncate rounded-2xl border px-2 text-base font-bold ${active ? "border-green bg-green text-white" : "border-field bg-white text-ink"}`}
                  >
                    {option.label}
                  </button>
                );
              })}
              {canTypeAmount ? (
                <input
                  inputMode="numeric"
                  aria-label={labels.other}
                  placeholder={labels.other}
                  value={other}
                  onChange={(e) => { setOther(digitsOnly(e.target.value)); setNudge(false); }}
                  className={`h-[52px] min-w-0 rounded-2xl border px-3.5 text-base ${nudge ? "border-danger" : "border-field"}`}
                />
              ) : null}
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={(e) => act("donate", e.currentTarget)} className={`h-[54px] flex-1 rounded-full text-[17px] font-bold text-white ${picked ? "bg-danger hover:opacity-90" : "bg-green hover:bg-green-dark"}`}>
              {labels.donate}
            </button>
            <button type="button" onClick={(e) => act("cart", e.currentTarget)} className="h-[54px] rounded-full border border-green bg-white px-5 text-base text-green">
              {added ? `✓ ${labels.added}` : labels.addToCart}
            </button>
          </div>
          <Link href={href} className="text-sm font-bold text-green underline-offset-4 hover:underline">{labels.more}</Link>
        </div>
        <div className="relative order-first min-h-[240px] md:order-none md:min-h-[460px]">
          {project.image ? <Image src={project.image} alt="" fill sizes="(max-width:768px) 100vw, 620px" className="object-cover" /> : <span className="absolute inset-0 bg-green-mint" />}
        </div>
      </div>
    </section>
  );
}
