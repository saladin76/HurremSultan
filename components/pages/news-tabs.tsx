"use client";

import Image from "next/image";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { BLOG, FEATURED_NEWS, NEWS, RAMADAN_2026 } from "@/lib/data/news";
import { cn } from "@/lib/utils";

const TONE = { blue: "#215292", pink: "#C764A6", gold: "#C9A227", green: "#00745A" };
const TABS = ["الأخبار", "المدونة", "التقارير"];

export function NewsTabs({ initial = 0 }: { initial?: number }) {
  const [tab, setTab] = useState(initial);
  const [rc, setRc] = useState(0);
  return (
    <>
      <div role="tablist" className="mt-5 flex w-fit max-w-full overflow-auto rounded-full border border-ivory-line bg-white p-[5px]">
        {TABS.map((l, i) => (
          <button key={l} role="tab" aria-selected={i === tab} type="button" onClick={() => setTab(i)} className={cn("h-[46px] whitespace-nowrap rounded-full px-[22px] text-base", i === tab ? "bg-green font-bold text-white" : "")}>{l}</button>
        ))}
      </div>

      {tab === 0 && (
        <div className="mt-6">
          <Link href={`/blog/${FEATURED_NEWS.slug}`} className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_10px_36px_rgba(23,62,72,.07)] md:grid-cols-2">
            <Image src={FEATURED_NEWS.img} alt="" width={800} height={520} className="block h-full min-h-[240px] w-full object-cover md:min-h-[300px]" />
            <div className="flex flex-col justify-center gap-3.5 p-6 md:p-11">
              <span className="flex gap-2.5 text-sm"><span className="rounded-full bg-green-mint px-3 py-1 font-bold text-green">{FEATURED_NEWS.tag}</span><span className="text-ink-mute">{FEATURED_NEWS.date}</span></span>
              <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.15]">{FEATURED_NEWS.title}</h2>
              <p className="leading-[1.8] text-ink-body">{FEATURED_NEWS.excerpt}</p>
              <span className="font-bold text-green">اقرأ الخبر ←</span>
            </div>
          </Link>
          <div className="mt-[18px] grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {NEWS.slice(1).map((n) => (
              <Link key={n.slug} href={`/blog/${n.slug}`} className="flex flex-col overflow-hidden rounded-[22px] bg-white">
                <Image src={n.img} alt="" width={480} height={300} className="block h-[170px] w-full object-cover" />
                <div className="flex flex-col gap-2 p-[18px]"><span className="text-[13px] text-ink-mute">{n.tag} · {n.date}</span><b className="font-display text-[21px] leading-tight">{n.title}</b></div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {tab === 1 && (
        <div className="mt-6 flex flex-col gap-4">
          {BLOG.map((b) => (
            <Link key={b.slug} href={`/blog/${b.slug}`} className="flex flex-wrap items-center gap-[clamp(14px,2.5vw,28px)] rounded-3xl bg-white p-[clamp(18px,2.6vw,30px)]">
              <b className="min-w-[110px] font-display text-[clamp(40px,5vw,64px)] leading-none" style={{ color: TONE[b.tone ?? "green"] }}>{b.big}</b>
              <span className="flex flex-[1_1_260px] flex-col gap-1.5"><span className="text-[13px] text-ink-mute">{b.tag} · {b.date}</span><b className="font-display text-[clamp(21px,2.2vw,28px)] leading-tight">{b.title}</b><span className="text-[15px] leading-[1.7] text-ink-body">{b.excerpt}</span></span>
              <span className="font-bold text-green">اقرأ ←</span>
            </Link>
          ))}
        </div>
      )}

      {tab === 2 && (
        <div className="mt-6">
          <div className="flex flex-col gap-5 rounded-[32px] bg-navy p-[clamp(22px,4vw,48px)] text-white">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><span className="font-bold text-gold-soft">تقرير الأثر</span><h2 className="mt-1 text-[clamp(30px,4vw,48px)] font-bold">أين كنّا في رمضان 2026؟</h2></div>
              <a href="https://www.youtube.com/@hurremsultanvakfi" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-white px-[22px] py-3 font-bold text-ink"><svg width="16" height="16" viewBox="0 0 24 24" fill="#173E48" aria-hidden><path d="M7 5v14l12-7z" /></svg>شاهد فيديو التقرير</a>
            </div>
            <div className="flex flex-wrap gap-2">
              {RAMADAN_2026.map(([n], i) => <button key={n} type="button" onClick={() => setRc(i)} className={cn("h-10 rounded-full px-4 text-sm", i === rc ? "bg-pink font-bold text-white" : "border border-[#3d6470] text-green-mint")}>{n}</button>)}
            </div>
            <div className="flex flex-col gap-2.5 rounded-[22px] border border-white/15 bg-white/[.07] p-[22px]">
              <b className="font-display text-[28px] text-gold-soft">{RAMADAN_2026[rc][0]}</b>
              <div className="flex flex-wrap gap-2">{RAMADAN_2026[rc][1].map((a) => <span key={a} className="rounded-full bg-white px-3.5 py-2 text-sm text-ink">{a}</span>)}</div>
              <span className="text-xs text-navy-mute">الأعداد التفصيلية لكل بلد في فيديو التقرير.</span>
            </div>
          </div>
          <div className="mt-[18px] grid grid-cols-1 gap-4 md:grid-cols-3">
            <Link href="/blog/qurbani-2026-report" className="flex flex-col gap-1.5 rounded-[22px] bg-white p-6"><b className="font-display text-2xl">تقرير نجاح الأضاحي 2026</b><span className="text-[13px] text-ink-mute">09.06.2026</span></Link>
            <Link href="/projects?cat=مساجد وآبار" className="flex flex-col gap-1.5 rounded-[22px] bg-white p-6"><b className="font-display text-2xl">تقارير مشاريع المساجد والآبار</b><span className="text-[13px] text-ink-mute">المشاريع المكتملة بالصور</span></Link>
            <button type="button" onClick={() => setTab(0)} className="flex flex-col gap-1.5 rounded-[22px] bg-white p-6 text-start"><b className="font-display text-2xl">تقارير الأنشطة</b><span className="text-[13px] text-ink-mute">الأرشيف الكامل</span></button>
          </div>
        </div>
      )}
    </>
  );
}
