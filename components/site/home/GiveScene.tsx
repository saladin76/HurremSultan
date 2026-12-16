"use client";

import { useMemo, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { addToCart } from "@/lib/minbar/cart";
import { flyToCart } from "@/lib/minbar/cart-feedback";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { MOSQUE_STAGES, SCENE_CHILD_ITEMS, SCENE_VILLAGE_ITEMS, sceneTotal, type SceneItemId } from "@/lib/site-pages/give-scene";
import { fill } from "./fill";

export interface GiveSceneItem {
  id: SceneItemId;
  /** USD; the mosque's is one stage. */
  amount: number;
  projectSlug: string;
  projectTitle: string;
  /** For a shares campaign: the shares one pick buys. */
  shares?: number;
}

export interface GiveSceneLabels {
  title: string;
  text: string;
  child: string;
  village: string;
  items: Record<SceneItemId, string>;
  /** "{done} of {total}" (raw). */
  stage: string;
  addStage: string;
  removeStage: string;
  total: string;
  addToCart: string;
  added: string;
  reset: string;
  pickOne: string;
  /** "{part}: {items}." (raw). */
  describe: string;
  describeEmpty: string;
  childDone: string;
  goesTo: string;
}

type Picks = Partial<Record<SceneItemId, number>>;

/**
 * "ابنِ عطاءك بيدك" (checklist items 63–67). The visitor builds a child's day and a
 * village by picking items; each item is a real project and amount set at
 * /dashboard/site-pages/scene, and "add to cart" adds one line per item. The drawings
 * are placeholder layers until the foundation sends its illustrations. Motion is
 * skipped for reduced-motion visitors, the scene turns to night in dark mode, and a
 * live region describes what has been built.
 */
export default function GiveScene({ items, labels }: { items: GiveSceneItem[]; labels: GiveSceneLabels }) {
  const locale = useLocale();
  const { format } = useMinbarMoney();
  const [picks, setPicks] = useState<Picks>({});
  const [added, setAdded] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const byId = useMemo(() => new Map(items.map((item) => [item.id, item])), [items]);
  const amounts = useMemo(() => Object.fromEntries(items.map((i) => [i.id, i.amount])), [items]);
  const childItems = SCENE_CHILD_ITEMS.filter((id) => byId.has(id));
  const villageItems = SCENE_VILLAGE_ITEMS.filter((id) => byId.has(id));
  const total = sceneTotal(picks, amounts);
  const has = (id: SceneItemId) => (picks[id] ?? 0) > 0;
  const childDone = childItems.length > 0 && childItems.every(has);
  const stages = picks.mosque ?? 0;

  const set = (id: SceneItemId, count: number) => { setAdded(false); setPicks((p) => ({ ...p, [id]: count })); };
  const toggle = (id: SceneItemId) => set(id, has(id) ? 0 : 1);

  const list = (ids: readonly SceneItemId[]) => {
    const names = ids.filter(has).map((id) => (id === "mosque" ? `${labels.items.mosque} (${fill(labels.stage, locale, { done: stages, total: MOSQUE_STAGES })})` : labels.items[id]));
    if (!names.length) return "";
    try { return new Intl.ListFormat(locale, { type: "conjunction" }).format(names); } catch { return names.join(", "); }
  };
  const description = [
    childItems.length ? (list(childItems) ? fill(labels.describe, locale, { part: labels.child, items: list(childItems) }) : "") : "",
    villageItems.length ? (list(villageItems) ? fill(labels.describe, locale, { part: labels.village, items: list(villageItems) }) : "") : "",
    childDone ? labels.childDone : "",
  ].filter(Boolean).join(" ") || labels.describeEmpty;

  const addAll = () => {
    if (!total) return;
    for (const item of items) {
      const count = picks[item.id] ?? 0;
      if (!count) continue;
      addToCart({ projectId: item.projectSlug, title: item.projectTitle, typeKey: "project", freqKey: "once", amount: item.amount * count, currency: "USD", ...(item.shares ? { shareCount: item.shares * count } : {}) });
    }
    flyToCart(button.current);
    setAdded(true);
    setPicks({});
  };

  const chip = (id: SceneItemId) => {
    const item = byId.get(id)!;
    if (id === "mosque") {
      return (
        <div key={id} className="flex flex-wrap items-center gap-2 rounded-2xl border border-ivory-line bg-white p-2 ps-3">
          <span className="min-w-0 flex-1 text-[15px] font-semibold text-ink">
            {labels.items.mosque} <span className="font-normal text-ink-mute">· {format(item.amount)}</span>
            <span className="block text-[13px] font-normal text-ink-mute">{fill(labels.stage, locale, { done: stages, total: MOSQUE_STAGES })}</span>
          </span>
          <button type="button" onClick={() => set("mosque", Math.max(0, stages - 1))} disabled={!stages} aria-label={labels.removeStage}
            className="grid h-9 w-9 place-items-center rounded-full border border-ivory-line text-lg text-ink disabled:opacity-40">−</button>
          <button type="button" onClick={() => set("mosque", Math.min(MOSQUE_STAGES, stages + 1))} disabled={stages >= MOSQUE_STAGES} aria-label={labels.addStage}
            className="grid h-9 w-9 place-items-center rounded-full bg-green text-lg text-white disabled:opacity-40">+</button>
        </div>
      );
    }
    const on = has(id);
    return (
      <button key={id} type="button" aria-pressed={on} onClick={() => toggle(id)} title={`${labels.goesTo} ${item.projectTitle}`}
        className={`flex items-center justify-between gap-2 rounded-2xl border p-3 text-start text-[15px] transition ${on ? "border-green bg-green-mint text-green-dark" : "border-ivory-line bg-white text-ink hover:border-green-line"}`}>
        <span className="font-semibold">{on ? "✓ " : ""}{labels.items[id]}</span>
        <span className="text-ink-mute">{format(item.amount)}</span>
      </button>
    );
  };

  return (
    <section className="give-scene site-container mt-14 md:mt-[104px]" aria-labelledby="give-scene-title">
      <div>
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2 id="give-scene-title" className="font-display text-[clamp(28px,3.2vw,38px)] font-bold leading-tight text-green">{labels.title}</h2>
          <p className="mt-3 text-[17px] leading-[1.8] text-ink-body">{labels.text}</p>
        </div>

        <div className={`grid gap-6 ${childItems.length && villageItems.length ? "lg:grid-cols-2" : "mx-auto max-w-xl"}`}>
          {childItems.length ? (
            <div className="rounded-3xl bg-white p-4 shadow-card">
              <h3 className="mb-3 font-display text-xl font-bold text-green">{labels.child}</h3>
              <ChildDrawing picks={picks} done={childDone} />
              <div className="mt-4 grid grid-cols-2 gap-2">{childItems.map(chip)}</div>
            </div>
          ) : null}
          {villageItems.length ? (
            <div className="rounded-3xl bg-white p-4 shadow-card">
              <h3 className="mb-3 font-display text-xl font-bold text-green">{labels.village}</h3>
              <VillageDrawing picks={picks} />
              <div className="mt-4 grid gap-2 sm:grid-cols-2">{villageItems.map(chip)}</div>
            </div>
          ) : null}
        </div>

        <p className="sr-only" aria-live="polite">{description}</p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-green-dark p-4 text-white md:px-6">
          <p className="text-lg">
            {labels.total}: <strong className="font-display text-2xl">{format(total)}</strong>
            {!total ? <span className="ms-2 text-sm opacity-80">{added ? labels.added : labels.pickOne}</span> : null}
          </p>
          <div className="flex gap-2">
            {total ? <button type="button" onClick={() => { setPicks({}); setAdded(false); }} className="rounded-full border border-white/40 px-4 py-2.5 text-sm">{labels.reset}</button> : null}
            <button ref={button} type="button" onClick={addAll} disabled={!total} className="rounded-full bg-white px-6 py-2.5 font-semibold text-green-dark disabled:opacity-50">{labels.addToCart}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Placeholder drawings (to be replaced by the foundation's illustrations) ─────── */

const layer = "motion-safe:animate-scene-pop [transform-box:fill-box] origin-bottom";

function Sky({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="[stop-color:var(--scene-sky-top)]" />
          <stop offset="1" className="[stop-color:var(--scene-sky-bottom)]" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${id}-sky)`} />
      <g className="scene-night">
        {[[40, 30], [90, 60], [150, 22], [230, 48], [300, 26], [360, 64], [190, 80]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#fff" />)}
        <path d="M352 34a16 16 0 1 0 14 22a13 13 0 1 1 -14 -22z" fill="#F4E3A1" />
      </g>
    </>
  );
}

function ChildDrawing({ picks, done }: { picks: Picks; done: boolean }) {
  const has = (id: SceneItemId) => (picks[id] ?? 0) > 0;
  return (
    <svg viewBox="0 0 400 260" className="block h-auto w-full overflow-hidden rounded-2xl" aria-hidden="true">
      <Sky id="child" />
      <rect y="200" width="400" height="60" className="fill-[var(--scene-ground)]" />
      {has("meal") ? (
        <g className={layer}>
          <rect x="250" y="170" width="90" height="8" rx="3" fill="#8A5A3B" />
          <rect x="258" y="178" width="6" height="26" fill="#8A5A3B" /><rect x="326" y="178" width="6" height="26" fill="#8A5A3B" />
          <ellipse cx="295" cy="166" rx="26" ry="6" fill="#fff" stroke="#D8D2C4" />
          <circle cx="287" cy="160" r="7" fill="#E9A23B" /><circle cx="300" cy="158" r="6" fill="#6BA368" /><circle cx="306" cy="163" r="5" fill="#C9542E" />
        </g>
      ) : null}
      {/* The child */}
      <g>
        {has("bag") ? <rect x="168" y="128" width="26" height="40" rx="6" className={`fill-pink ${layer}`} /> : null}
        <rect x="176" y="168" width="12" height="36" rx="5" fill="#5B4636" /><rect x="194" y="168" width="12" height="36" rx="5" fill="#5B4636" />
        <rect x="170" y="118" width="42" height="56" rx="14" className={has("clothes") ? "fill-green transition-colors" : "fill-[#B9B4AA] transition-colors"} />
        {has("clothes") ? <path d="M178 120 L191 136 L204 120" fill="none" stroke="#fff" strokeWidth="3" className={layer} /> : null}
        <rect x="158" y="124" width="12" height="38" rx="6" fill="#E2B48C" />
        <g className={done ? "origin-[218px_128px] motion-safe:animate-scene-wave" : ""}>
          <rect x="212" y={done ? 92 : 124} width="12" height="38" rx="6" fill="#E2B48C" />
        </g>
        <circle cx="191" cy="98" r="22" fill="#E2B48C" />
        <path d="M169 92 a22 22 0 0 1 44 0 q-22 -14 -44 0z" fill="#3B2A20" />
        <circle cx="184" cy="98" r="2.2" fill="#2A1E17" /><circle cx="198" cy="98" r="2.2" fill="#2A1E17" />
        <path d={done || has("toy") || has("meal") ? "M183 107 q8 7 16 0" : "M184 109 h14"} fill="none" stroke="#2A1E17" strokeWidth="2" strokeLinecap="round" />
      </g>
      {has("toy") ? (
        <g className={layer}>
          <line x1="150" y1="160" x2="110" y2="70" stroke="#5B4636" strokeWidth="1.5" />
          <path d="M110 46 L128 70 L110 94 L92 70z" className="fill-gold" /><path d="M110 46 L110 94 M92 70 L128 70" stroke="#fff" strokeWidth="1.5" />
        </g>
      ) : null}
    </svg>
  );
}

function VillageDrawing({ picks }: { picks: Picks }) {
  const has = (id: SceneItemId) => (picks[id] ?? 0) > 0;
  const stages = picks.mosque ?? 0;
  return (
    <svg viewBox="0 0 400 260" className="block h-auto w-full overflow-hidden rounded-2xl" aria-hidden="true">
      <Sky id="village" />
      {has("solar") ? <circle cx="60" cy="50" r="20" fill="#F2C14E" className={`scene-day ${layer}`} /> : null}
      <rect y="196" width="400" height="64" className={`transition-colors duration-700 ${has("well") ? "fill-[#7DB26B]" : "fill-[var(--scene-ground)]"}`} />
      {has("well") ? (
        <g className={layer}>
          {[30, 70, 330, 370].map((x) => <path key={x} d={`M${x} 206 q4 -14 8 0 M${x + 4} 206 q6 -18 10 -2`} stroke="#3F7D3A" strokeWidth="3" fill="none" />)}
          <rect x="44" y="176" width="44" height="26" rx="4" fill="#9C8C78" /><rect x="40" y="148" width="4" height="30" fill="#6B5A48" /><rect x="88" y="148" width="4" height="30" fill="#6B5A48" />
          <path d="M34 150 L66 132 L98 150z" fill="#8A5A3B" /><rect x="62" y="152" width="8" height="16" className="fill-[#5DA9D6]" />
        </g>
      ) : null}
      {/* A house */}
      <rect x="120" y="150" width="70" height="50" fill="#E9DFCF" /><path d="M112 152 L155 118 L198 152z" fill="#A8623F" />
      <rect x="134" y="164" width="16" height="16" className={has("solar") ? "fill-[#FFD866]" : "fill-[#6E6A63]"} /><rect x="160" y="170" width="16" height="30" fill="#7A5236" />
      {has("solar") ? <g className={layer}><path d="M130 136 L158 120 L172 132 L144 148z" fill="#2E4F7A" stroke="#C8D6EA" strokeWidth="1" /></g> : null}
      {/* The mosque, one stage at a time */}
      {stages >= 1 ? <rect x="236" y="190" width="120" height="10" fill="#CFC4B0" className={layer} /> : null}
      {stages >= 2 ? <g className={layer}><rect x="246" y="146" width="100" height="44" fill="#F4EEE2" /><path d="M288 190 v-22 a8 8 0 0 1 16 0 v22z" className="fill-green" /></g> : null}
      {stages >= 3 ? <path d="M266 146 a30 30 0 0 1 60 0z" className={`fill-green ${layer}`} /> : null}
      {stages >= 4 ? (
        <g className={layer}>
          <rect x="350" y="104" width="12" height="86" fill="#F4EEE2" /><path d="M348 104 L356 88 L364 104z" className="fill-green" />
          <path d="M296 108 a6 6 0 1 0 4 10 a5 5 0 1 1 -4 -10z" className="fill-gold" />
        </g>
      ) : null}
      {has("mushaf") ? (
        <g className={layer}>
          <path d="M214 198 l10 -14 l10 14z" fill="#8A5A3B" />
          <path d="M208 184 q16 -8 16 0 q0 -8 16 0 v-14 q-16 -8 -16 0 q0 -8 -16 0z" className="fill-green-dark" stroke="#E9C46A" strokeWidth="1.2" />
        </g>
      ) : null}
    </svg>
  );
}
