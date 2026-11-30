"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { pctOf, type Project } from "@/lib/data/projects";
import { Progress } from "@/components/ui/progress";
import { cn, formatMoney } from "@/lib/utils";
import { AddToCartIcon } from "./add-to-cart";

/** Arabic card used inside client-side listings (projects browser, search). */
export function ProjectCardClient({ p, className }: { p: Project; className?: string }) {
  const her = p.category === "#هي_السند";
  const pct = pctOf(p);
  return (
    <article className={cn("flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_2px_14px_rgba(23,62,72,.05)]", className)}>
      <div className="relative">
        <Image src={p.img} alt="" width={560} height={380} className="block h-[190px] w-full object-cover" />
        <span className={cn("absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold", her ? "bg-pink text-white" : "bg-white text-green")}>{p.category}</span>
        {pct >= 80 && <span className="absolute left-3 top-3 rounded-full bg-pink px-2.5 py-1 text-xs font-bold text-white">اقترب من هدفه</span>}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-[18px]">
        <Link href={`/project/${p.slug}`} className="font-display text-[22px] font-bold leading-tight hover:text-green">{p.title}</Link>
        <span className="text-[13px] text-ink-mute">{p.where}</span>
        {p.goal ? (
          <>
            <Progress value={pct} tone={her ? "pink" : "green"} className="h-[7px]" />
            <div className="flex justify-between text-[13px] text-ink-mute"><span><b className="text-ink">{formatMoney(p.raised ?? 0, "ar")}</b> من {formatMoney(p.goal, "ar")}</span><span>{pct}%</span></div>
          </>
        ) : (
          <span className="text-[13px] text-ink-mute">{p.note}</span>
        )}
        <div className="mt-auto flex gap-1.5">
          {p.amounts.slice(0, 3).map((a) => (
            <Link key={a} href={`/project/${p.slug}?amount=${a}`} className="grid h-10 flex-1 place-items-center rounded-xl border border-field text-sm hover:border-green">{formatMoney(a, "ar")}</Link>
          ))}
        </div>
        <div className="flex gap-2">
          <Link href={`/project/${p.slug}`} className="grid h-11 flex-1 place-items-center rounded-full bg-green font-bold text-white hover:bg-green-dark">تبرّع الآن</Link>
          <AddToCartIcon className="h-11 w-11" item={{ slug: p.slug, title: p.title, img: p.img, amount: p.amounts[0], kind: p.type }} />
        </div>
      </div>
    </article>
  );
}
