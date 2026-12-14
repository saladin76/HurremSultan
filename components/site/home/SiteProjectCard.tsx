"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLocale } from "next-intl";
import { miaPath } from "@/lib/minbar/routes";
import type { MinbarProject } from "@/lib/minbar/projects";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { useQuickGive } from "./useQuickGive";
import { fill } from "./fill";

export interface SiteProjectCardLabels {
  donate: string;
  /** "Add {title} to cart": the basket button's accessible name (raw message). */
  addToCart: string;
  added: string;
  /** "of {goal}" (raw message). */
  of: string;
  openGoal: string;
}

/**
 * The approved design's project card (`components/site/project-card.tsx`): photo with the
 * category chip, title, place, funding bar, then "donate" (to the project page) and a basket
 * button that adds the campaign's first card amount. #هي_السند campaigns take the pink tone.
 */
export default function SiteProjectCard({
  project,
  labels,
  partnerCategoryId,
}: {
  project: MinbarProject;
  labels: SiteProjectCardLabels;
  /** The category bound to the #هي_السند page: its campaigns are drawn in pink. */
  partnerCategoryId?: string | null;
}) {
  const locale = useLocale();
  const { format } = useMinbarMoney();
  const { options, give } = useQuickGive(project, 1);
  const [added, setAdded] = useState(false);
  const href = miaPath("projectDetail", locale, project.slug);
  const her = Boolean(partnerCategoryId && project.categories.some((c) => c.id === partnerCategoryId));
  const chip = project.categories[0]?.label || project.regionLabel;
  const pct = project.goal && project.goal > 0 ? Math.min(100, Math.round((project.raised / project.goal) * 100)) : null;

  return (
    <article className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-card">
      <Link href={href} className="relative block" tabIndex={-1} aria-hidden="true">
        {project.image ? (
          <Image src={project.image} alt="" width={640} height={420} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 400px" className="block h-[200px] w-full object-cover" />
        ) : (
          <span className="block h-[200px] w-full bg-green-mint" />
        )}
        {chip ? (
          <span className={`absolute end-3.5 top-3.5 rounded-full px-3 py-1 text-[13px] font-bold ${her ? "bg-pink text-white" : "bg-white text-green"}`}>{chip}</span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Link href={href} className="font-display text-[23px] font-bold leading-tight hover:text-green">{project.title}</Link>
        {project.regionLabel && project.regionLabel !== chip ? <span className="text-[13px] text-ink-mute">{project.regionLabel}</span> : null}
        {pct !== null ? (
          <>
            <div className="flex justify-between text-sm text-ink-mute">
              <span><b className="text-ink">{format(project.raised)}</b> {fill(labels.of, locale, { goal: format(project.goal as number) })}</span>
              <span dir="ltr">{pct}%</span>
            </div>
            <div className={`h-2 overflow-hidden rounded-full ${her ? "bg-pink-blush" : "bg-green-mint"}`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
              <div className={`h-full rounded-full ${her ? "bg-pink" : "bg-green"}`} style={{ width: `${pct}%` }} />
            </div>
          </>
        ) : (
          <span className="text-sm text-ink-mute">{labels.openGoal}</span>
        )}
        <div className="mt-auto flex gap-2">
          <Link href={href} className={`grid h-[46px] flex-1 place-items-center rounded-full text-[15px] font-bold text-white ${her ? "bg-pink hover:bg-pink-deep" : "bg-green hover:bg-green-dark"}`}>{labels.donate}</Link>
          {options[0] ? (
            <button
              type="button"
              aria-label={added ? labels.added : fill(labels.addToCart, locale, { title: project.title })}
              title={options[0].label}
              onClick={(event) => { if (give(options[0], "cart", event.currentTarget)) setAdded(true); }}
              className={`grid h-[46px] w-[46px] place-items-center rounded-full border bg-white ${her ? "border-pink text-pink" : "border-green text-green"}`}
            >
              {added ? (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6h15l-1.6 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.6L5 3H2" /><circle cx="9.5" cy="20" r="1.3" /><circle cx="17.5" cy="20" r="1.3" /></svg>
              )}
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
