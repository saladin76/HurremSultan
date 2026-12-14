"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { fill } from "./fill";

export interface WorkMapCountry {
  /** ISO 3166-1 alpha-2. */
  code: string;
  name: string;
  /** SVG path of the country in the map's frame; "" for a country too small to draw. */
  d: string;
  /** Marker position in the map's frame. */
  at: [number, number];
  count: number;
  /** Where "all projects" goes: the country's category page. */
  href: string;
  projects: { slug: string; title: string; image: string | null; href: string }[];
}

export interface WorkMapLabels {
  mapLabel: string;
  origin: string;
  /** Raw ICU messages: `{count, plural, …}` and "All projects in {country}". */
  projects: string;
  viewAll: string;
  pause: string;
  play: string;
  empty: string;
}

const TOUR_MS = 4500;

/** A curve from Istanbul that bows upwards, so lines to neighbours do not lie flat. */
function arc(from: [number, number], to: [number, number]): string {
  const [x1, y1] = from, [x2, y2] = to;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const lift = Math.min(120, Math.hypot(x2 - x1, y2 - y1) * 0.35);
  return `M${x1},${y1} Q${mx},${my - lift} ${x2},${y2}`;
}

/**
 * "Where we work" (checklist item 62): the countries of the categories that carry a
 * country code, coloured, each with a circle counting its projects and a curved line
 * from Istanbul. A slow tour moves from country to country until the visitor picks one
 * (or presses pause); picking shows that country's projects with their photos.
 * "Reduce motion" turns the tour off. The country buttons under the map are the
 * keyboard and screen-reader way in; the map itself repeats them for the mouse.
 */
export default function WorkMap({
  width,
  height,
  origin,
  countries,
  labels,
}: {
  width: number;
  height: number;
  origin: [number, number];
  countries: WorkMapCountry[];
  labels: WorkMapLabels;
}) {
  const locale = useLocale();
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(false);

  useEffect(() => {
    if (countries.length < 2 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    setTouring(true);
  }, [countries.length]);

  useEffect(() => {
    if (!touring) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % countries.length), TOUR_MS);
    return () => clearInterval(timer);
  }, [touring, countries.length]);

  const pick = (index: number) => {
    setTouring(false);
    setActive(index);
  };

  const current = countries[active];
  if (!current) return null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="relative overflow-hidden rounded-[28px] bg-white shadow-card">
        <div className="relative w-full" style={{ aspectRatio: `${width} / ${height}` }}>
          <Image src="/site/world-map.svg" alt="" fill unoptimized className="object-cover" />
          <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 h-full w-full" role="img" aria-label={labels.mapLabel}>
            {countries.map((c, i) => (c.d ? (
              <path key={c.code} d={c.d} className={i === active ? "fill-green" : "fill-green-line"} stroke="#fff" strokeWidth={0.8} onClick={() => pick(i)} style={{ cursor: "pointer", transition: "fill .3s" }} />
            ) : null))}
            {countries.map((c, i) => (
              <path key={`arc-${c.code}`} d={arc(origin, c.at)} fill="none" className={i === active ? "stroke-pink" : "stroke-green"} strokeOpacity={i === active ? 0.9 : 0.35} strokeWidth={i === active ? 2.2 : 1.3} strokeDasharray={i === active ? undefined : "4 5"} strokeLinecap="round" />
            ))}
            <g aria-hidden="true">
              <circle cx={origin[0]} cy={origin[1]} r={6} className="fill-pink" />
              <circle cx={origin[0]} cy={origin[1]} r={11} fill="none" className="stroke-pink" strokeOpacity={0.4} strokeWidth={2} />
            </g>
            {countries.map((c, i) => {
              const r = Math.min(20, 11 + Math.sqrt(c.count) * 2.4);
              return (
                <g key={`pin-${c.code}`} onClick={() => pick(i)} style={{ cursor: "pointer" }} aria-hidden="true">
                  <circle cx={c.at[0]} cy={c.at[1]} r={r} className={i === active ? "fill-pink" : "fill-green"} stroke="#fff" strokeWidth={2} />
                  <text x={c.at[0]} y={c.at[1]} dy="0.35em" textAnchor="middle" fill="#fff" fontSize={r > 14 ? 13 : 11} fontWeight={700}>{c.count}</text>
                </g>
              );
            })}
          </svg>
        </div>
        {countries.length > 1 ? (
          <button
            type="button"
            onClick={() => setTouring((t) => !t)}
            className="absolute bottom-3 start-3 rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-bold text-green shadow-card"
            aria-pressed={!touring}
          >
            {touring ? labels.pause : labels.play}
          </button>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 rounded-[28px] bg-white p-5 shadow-card md:p-6" aria-live="polite">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[28px] font-bold text-green">{current.name}</h3>
          <span className="text-sm text-ink-mute">{fill(labels.projects, locale, { count: current.count })}</span>
        </div>
        {current.projects.length ? (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {current.projects.map((p) => (
              <li key={p.slug}>
                <Link href={p.href} className="flex items-center gap-3 rounded-2xl p-1.5 hover:bg-ivory">
                  {p.image ? (
                    <Image src={p.image} alt="" width={96} height={72} className="h-[60px] w-[80px] flex-none rounded-xl object-cover" />
                  ) : (
                    <span className="h-[60px] w-[80px] flex-none rounded-xl bg-green-mint" />
                  )}
                  <span className="font-bold leading-snug">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-mute">{labels.empty}</p>
        )}
        <Link href={current.href} className="mt-auto inline-grid h-[46px] place-items-center rounded-full bg-green px-5 font-bold text-white hover:bg-green-dark">
          {fill(labels.viewAll, locale, { country: current.name })}
        </Link>
      </div>

      <div className="flex flex-wrap gap-2.5 lg:col-span-2" role="group" aria-label={labels.mapLabel}>
        {countries.map((c, i) => (
          <button
            key={c.code}
            type="button"
            aria-pressed={i === active}
            onClick={() => pick(i)}
            className={`rounded-full border px-4 py-2.5 text-[16px] ${i === active ? "border-green bg-green text-white" : "border-ivory-line bg-white text-ink"}`}
          >
            {c.name} <span className={i === active ? "text-white/80" : "text-ink-mute"}>· {c.count}</span>
          </button>
        ))}
      </div>
      <span className="sr-only">{labels.origin}</span>
    </div>
  );
}
