"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BANKS_LOCALE } from "@/lib/locales";
import { PROJECTS, pctOf } from "@/lib/data/projects";
import { ALL_POSTS } from "@/lib/data/news";
import { SearchIcon } from "@/components/site/icons";

const PAGES = [
  ["الزكاة: واحدٌ من أربعين", "احسب زكاتك ووزّعها", "/zakat"], ["الأوقاف: الوقف لا يشيخ", "صمّم وقفك", "/waqf"], ["#هي_السند", "حملة نساء الإحسان", "/she-is-the-support"],
  ["الأضاحي", "وكّلنا بأضحيتك", "/qurbani"], ["أهدِ عطاءً", "تبرّع باسم من تحب", "/gift"], ["حساباتنا البنكية", "IBAN بالليرة والدولار واليورو", "/bank-accounts"],
  ["من نحن", "الرؤية والرسالة وحقوق المتبرع", "/about-us"], ["التطوع", "وقتك أيضًا صدقة", "/get-involved#volunteer"], ["تواصل معنا", "واتساب، هاتف، بريد", "/contact-us"], ["الخصوصية", "بياناتك أمانة", "/privacy"],
];
const POPULAR = ["زكاة", "غزة", "بئر", "وقف", "أيتام"];

export function SearchPage() {
  const sp = useSearchParams();
  const locale = useLocale();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const groups = useMemo(() => {
    const term = q.trim();
    const m = (s: string) => !term || s.includes(term);
    return [
      { t: "المشاريع", color: "#00745A", items: PROJECTS.filter((p) => m(p.title + p.category + p.where + p.summary)).map((p) => ({ t: p.title, s: `${p.category} · ${p.goal ? `${pctOf(p)}%` : p.note}`, href: `/${p.slug}` })) },
      { t: "صفحات", color: "#C764A6", items: PAGES.filter((x) => (x[2] !== "/bank-accounts" || locale === BANKS_LOCALE) && m(x[0] + x[1])).map((x) => ({ t: x[0], s: x[1], href: x[2] })) },
      { t: "الأخبار والمدونة", color: "#215292", items: ALL_POSTS.filter((p) => m(p.title + p.tag + p.excerpt)).map((p) => ({ t: p.title, s: `${p.kind === "blog" ? "المدونة · " : ""}${p.date}`, href: `/blog/${p.slug}` })) },
    ].filter((g) => g.items.length);
  }, [q, locale]);

  return (
    <>
      <section className="container pt-9 md:pt-16">
        <h1 className="text-[clamp(36px,4.6vw,60px)] font-extrabold">ابحث في الموقع</h1>
        <label className="mt-5 flex items-center gap-3 rounded-3xl bg-white px-5 shadow-[0_8px_30px_rgba(23,62,72,.06)]">
          <SearchIcon size={22} className="text-ink-mute" />
          <input autoFocus aria-label="ابحث" value={q} onChange={(e) => setQ(e.target.value)} placeholder="زكاة، بئر، غزة، أيتام…" className="h-[68px] min-w-0 flex-1 bg-transparent text-xl outline-none" />
        </label>
        <div className="mt-3.5 flex flex-wrap gap-2"><span className="self-center text-sm text-ink-mute">يبحث الناس عن:</span>{POPULAR.map((t) => <button key={t} type="button" onClick={() => setQ(t)} className="h-[38px] rounded-full border border-ivory-line bg-white px-3.5 text-sm">{t}</button>)}</div>
      </section>
      <section className="container mt-7 flex flex-col gap-6">
        {groups.map((g) => (
          <div key={g.t}>
            <div className="mb-2.5 flex items-baseline justify-between"><b className="font-display text-2xl">{g.t}</b><span className="text-[13px] text-ink-mute">{g.items.length} نتيجة</span></div>
            <div className="overflow-hidden rounded-[22px] bg-white">
              {g.items.map((i) => (
                <Link key={i.href + i.t} href={i.href} className="flex items-center gap-3.5 border-b border-ivory-rule px-5 py-3.5 last:border-0 hover:bg-ivory">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: g.color }} />
                  <span className="flex flex-1 flex-col"><b>{i.t}</b><span className="text-[13px] text-ink-mute">{i.s}</span></span>
                  <span className="text-green">←</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
        {groups.length === 0 && <div className="rounded-3xl bg-white p-10 text-center"><b className="font-display text-[26px]">لا نتائج لـ «{q}»</b><p className="mt-2 text-ink-mute">جرّب: زكاة، بئر، غزة، أيتام، وقف.</p></div>}
      </section>
    </>
  );
}
