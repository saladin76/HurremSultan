"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import { CATEGORIES, PROJECTS, pctOf } from "@/lib/data/projects";
import { ProjectCardClient } from "@/components/site/project-card-client";
import { Segmented } from "@/components/ui/segmented";
import { SearchIcon } from "@/components/site/icons";
import { cn, formatMoney } from "@/lib/utils";

const SORTS = ["الأقرب لهدفه", "الأكثر دعمًا", "أبجديًا"];

export function ProjectsBrowser({ initialQuery = "", initialCat = "الكل" }: { initialQuery?: string; initialCat?: string }) {
  const [q, setQ] = useState(initialQuery);
  const [cat, setCat] = useState(Math.max(0, CATEGORIES.indexOf(initialCat as never)));
  const [sort, setSort] = useState(0);
  const [view, setView] = useState(0);

  const items = useMemo(() => {
    const term = q.trim();
    let list = PROJECTS.filter((p) => (cat === 0 || p.category === CATEGORIES[cat]) && (!term || (p.title + p.category + p.where).includes(term)));
    if (sort === 0) list = [...list].sort((a, b) => pctOf(b) - pctOf(a));
    if (sort === 1) list = [...list].sort((a, b) => b.weight - a.weight);
    if (sort === 2) list = [...list].sort((a, b) => a.title.localeCompare(b.title, "ar"));
    return list;
  }, [q, cat, sort]);

  return (
    <>
      <div className="mt-7 flex flex-col gap-3 rounded-3xl bg-white p-3.5 shadow-[0_8px_30px_rgba(23,62,72,.05)]">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="flex min-w-0 flex-[1_1_260px] items-center gap-2.5 rounded-2xl bg-ivory px-4">
            <SearchIcon className="text-ink-mute" />
            <input aria-label="ابحث في المشاريع" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث: بئر، غزة، أيتام…" className="h-[50px] min-w-0 flex-1 bg-transparent text-base outline-none" />
          </label>
          <Segmented value={sort} onChange={setSort} options={SORTS.map((l, i) => ({ value: i, label: l }))} />
          <Segmented value={view} onChange={setView} options={[{ value: 0, label: "شبكة" }, { value: 1, label: "قائمة" }]} />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
          {CATEGORIES.map((c, i) => (
            <button key={c} type="button" onClick={() => setCat(i)} className={cn("h-10 shrink-0 rounded-full px-4 text-sm", i === cat ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white text-ink")}>
              {c} <span className="text-xs opacity-60">{i === 0 ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7">
        <span className="text-sm text-ink-mute">{items.length} مشروعًا</span>
        {items.length === 0 ? (
          <div className="mt-3 rounded-3xl bg-white p-10 text-center">
            <b className="font-display text-[26px]">لا مشاريع بهذا البحث</b>
            <p className="my-3 text-ink-mute">جرّب كلمة أخرى، أو تبرّع حيث الحاجة أشد.</p>
            <Link href="/" className="inline-block rounded-full bg-green px-6 py-3 font-bold text-white">حيث الحاجة أشد</Link>
          </div>
        ) : view === 0 ? (
          <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => <ProjectCardClient key={p.slug} p={p} />)}
          </div>
        ) : (
          <div className="mt-3 overflow-hidden rounded-3xl bg-white">
            {items.map((p) => (
              <div key={p.slug} className="flex flex-wrap items-center gap-3.5 border-b border-ivory-rule px-4 py-3 last:border-0">
                <Image src={p.img} alt="" width={64} height={52} className="h-[52px] w-16 rounded-xl object-cover" />
                <span className="flex min-w-0 flex-[1_1_200px] flex-col gap-0.5"><b className="font-display text-[19px]">{p.title}</b><span className="text-xs text-ink-mute">{p.category} · {p.where}</span></span>
                <span className="w-[120px] text-[13px] text-ink-mute">{p.goal ? `${pctOf(p)}% من الهدف` : p.note}</span>
                {p.goal && <span className="hidden text-[13px] text-ink-mute md:inline">{formatMoney(p.raised ?? 0, "ar")}</span>}
                <Link href={`/project/${p.slug}`} className="rounded-full bg-green px-5 py-2 text-sm font-bold text-white">تبرّع</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
