"use client";

import { localeDirection } from "@/lib/locales";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { MinbarSlide } from "@/lib/minbar/projects";
import SitePage from "../SitePage";

/** How long a slide stays before the next one, in ms (the design's 7 s). */
const INTERVAL = 7000;
/** A horizontal finger movement longer than this changes the slide. */
const SWIPE_PX = 40;

/**
 * Home hero, built from the approved design (`components/home/hero.tsx`), fed by the
 * dashboard's hero slides (`/dashboard/slides`): photo, tag, title, text, button label, link.
 *
 * On top of the design (owner, 2026-12-13: the old hero was confusing):
 *  - the active slide's item shows how long until the next one (a progress bar);
 *  - a pause button, and the slideshow also waits while the pointer or keyboard focus is
 *    on it; visitors who ask for reduced motion get no automatic change at all;
 *  - swipe on phones (the right way round in Arabic) and arrow keys;
 *  - the design's trust strip under the slider.
 * One slide shows no list, no dots and no timer.
 */
export default function HeroSlider({ slides }: { slides: MinbarSlide[] }) {
  const t = useTranslations("homepage");
  const locale = useLocale();
  const rtl = localeDirection(locale) === "rtl";
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const many = count > 1;
  const running = many && !paused && !held && !reducedMotion;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setIndex((v) => (v + 1) % count), INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, index, count]);

  const toggle = () => {
    if (paused || reducedMotion) {
      setPaused(false);
      setReducedMotion(false);
    } else setPaused(true);
  };
  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (!many || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    const forward = (e.key === "ArrowLeft") === rtl;
    go(index + (forward ? 1 : -1));
  };
  const onTouchStart = (e: TouchEvent) => { touchX.current = e.touches[0]?.clientX ?? null; };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchX.current;
    touchX.current = null;
    const end = e.changedTouches[0]?.clientX;
    if (!many || start == null || end == null || Math.abs(end - start) < SWIPE_PX) return;
    /* Content runs right-to-left in Arabic, so the next slide comes in from the left. */
    const forward = rtl ? end > start : end < start;
    go(index + (forward ? 1 : -1));
  };

  if (!count) return null;
  const s = slides[Math.min(index, count - 1)];
  const trust = [t("slider.trust1"), t("slider.trust2"), t("slider.trust3"), t("slider.trust4")];

  return (
    <SitePage>
      <section>
        <h1 className="sr-only">{t("heroTitle")}</h1>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={t("slider.label")}
          tabIndex={-1}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocusCapture={() => setHeld(true)}
          onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false); }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative h-[min(600px,135vw)] min-h-[480px] overflow-hidden bg-navy md:mx-[4.4%] md:mt-5 md:h-[min(640px,72vh)] md:min-h-[520px] md:rounded-[36px]"
        >
          {/* Full-width photos (checklist item 45): a slow Ken Burns zoom on the
              current one and a soft crossfade between them. The first loads at
              once, the others lazily (item 52). */}
          {slides.map((slide, k) =>
            slide.image ? (
              <div key={slide.id} aria-hidden="true" className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ease-out ${k === index ? "opacity-100" : "opacity-0"}`}>
                <Image
                  key={k === index ? `on-${index}` : "off"}
                  src={slide.image}
                  alt=""
                  fill
                  priority={k === 0}
                  loading={k === 0 ? undefined : "lazy"}
                  sizes="100vw"
                  className={`object-cover ${k === index && !reducedMotion ? "animate-ken-burns motion-reduce:animate-none" : ""}`}
                />
              </div>
            ) : null,
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(0deg,rgba(23,62,72,.96)_0%,rgba(23,62,72,.6)_55%,rgba(23,62,72,.12)_100%)] md:bg-[linear-gradient(270deg,rgba(23,62,72,.92)_0%,rgba(23,62,72,.7)_38%,rgba(23,62,72,0)_70%)] md:ltr:bg-[linear-gradient(90deg,rgba(23,62,72,.92)_0%,rgba(23,62,72,.7)_38%,rgba(23,62,72,0)_70%)]"
          />

          <div className="site-container relative flex h-full">
          <div
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={t("slider.position", { n: index + 1, total: count })}
            aria-live={running ? "off" : "polite"}
            className="relative flex w-full max-w-[620px] animate-hero-in motion-reduce:animate-none flex-col justify-end gap-3.5 pb-20 pt-6 md:justify-center md:gap-4 md:py-14"
          >
            {s.tag ? <span className="self-start rounded-full bg-pink-blush px-3.5 py-1.5 text-sm font-bold text-pink-deep">{s.tag}</span> : null}
            <h2 className="m-0 text-[clamp(30px,5vw,60px)] font-extrabold leading-[1.08] text-white">{s.title}</h2>
            {s.text ? <p className="m-0 text-[clamp(15px,1.6vw,19px)] leading-[1.7] text-green-mint">{s.text}</p> : null}
            {s.href ? (
              <div className="mt-1 flex flex-wrap gap-3">
                <Link href={s.href} className="rounded-full bg-white px-7 py-3.5 font-bold text-green no-underline hover:bg-ivory">
                  {s.buttonText || t("slider.donate")}
                </Link>
                <Link href={s.href} className="rounded-full border border-solid border-white/60 px-6 py-3.5 text-white no-underline hover:bg-white/10">
                  {t("slider.learnMore")}
                </Link>
              </div>
            ) : null}
          </div>

          {many ? (
            <>
              {/* Phones: dots, the counter and the pause button along the bottom edge. */}
              <div className="absolute inset-x-6 bottom-5 flex items-center gap-2 md:hidden">
                {slides.map((slide, k) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={t("slider.goTo", { n: k + 1, title: slide.title })}
                    aria-current={k === index ? "true" : undefined}
                    onClick={() => go(k)}
                    className="-my-2 flex h-6 cursor-pointer items-center border-0 bg-transparent p-0"
                  >
                    <span aria-hidden className={`block h-2 rounded-full transition-all ${k === index ? "w-8 bg-white" : "w-2 bg-white/40"}`} />
                  </button>
                ))}
                <Counter index={index} count={count} className="ms-auto" />
                <PauseButton paused={paused || reducedMotion} onToggle={toggle} t={t} />
              </div>

              {/* Desktop: the design's numbered list, with the timer on the current one. */}
              <div className="absolute inset-y-7 end-6 hidden w-[300px] flex-col justify-center gap-1.5 md:flex">
                {slides.map((slide, k) => {
                  const active = k === index;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={t("slider.goTo", { n: k + 1, title: slide.title })}
                      aria-current={active ? "true" : undefined}
                      onClick={() => go(k)}
                      className={`relative flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-[14px] border-0 px-4 py-3 text-start text-[15px] leading-snug text-white transition-colors backdrop-blur-md ${active ? "bg-navy/60 ring-1 ring-white/40" : "bg-navy/35 hover:bg-navy/50"}`}
                    >
                      <span className="text-[13px] font-bold text-gold-soft">{String(k + 1).padStart(2, "0")}</span>
                      <span className="line-clamp-2">{slide.title}</span>
                      {active ? (
                        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15">
                          <span
                            key={`${index}-${running}`}
                            className={`block h-full origin-left bg-gold-soft rtl:origin-right ${running ? "animate-hero-progress" : "scale-x-0"}`}
                          />
                        </span>
                      ) : null}
                    </button>
                  );
                })}
                {/* Arrows, the 01 / 05 counter and pause (checklist item 51). */}
                <div className="mt-2 flex items-center gap-2 self-end">
                  <ArrowButton label={t("slider.previous")} onClick={() => go(index - 1)} back />
                  <Counter index={index} count={count} />
                  <ArrowButton label={t("slider.next")} onClick={() => go(index + 1)} />
                  <PauseButton paused={paused || reducedMotion} onToggle={toggle} t={t} />
                </div>
              </div>
            </>
          ) : null}
          </div>
        </div>

        {/* The design's trust strip: a pill over the slider's edge on desktop, chips on phones. */}
        <div className="relative z-[1] mx-auto -mt-7 hidden max-w-[1040px] flex-wrap justify-around gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-medium text-ink shadow-[0_8px_30px_rgba(23,62,72,.08)] md:flex">
          {trust.map((x) => <span key={x}><span aria-hidden="true" className="text-green">✓ </span>{x}</span>)}
        </div>
        <div className="site-container mt-3 flex flex-wrap justify-center gap-2 text-[13px] text-ink md:hidden">
          {trust.slice(0, 3).map((x) => <span key={x} className="rounded-full bg-white px-3 py-1.5"><span aria-hidden="true" className="text-green">✓ </span>{x}</span>)}
        </div>
      </section>
    </SitePage>
  );
}

function Counter({ index, count, className = "" }: { index: number; count: number; className?: string }) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <span dir="ltr" aria-hidden="true" className={`min-w-[64px] text-center text-[13px] font-bold tracking-wider text-white ${className}`}>
      {pad(index + 1)} <span className="text-white/50">/ {pad(count)}</span>
    </span>
  );
}

/** Previous / next. The chevron follows the reading direction (rtl:-scale-x-100). */
function ArrowButton({ label, onClick, back = false }: { label: string; onClick: () => void; back?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-solid border-white/40 bg-navy/40 p-0 text-white hover:bg-navy/60"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="rtl:-scale-x-100">
        <path d={back ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
      </svg>
    </button>
  );
}

function PauseButton({ paused, onToggle, t, className = "" }: { paused: boolean; onToggle: () => void; t: ReturnType<typeof useTranslations>; className?: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? t("slider.play") : t("slider.pause")}
      title={paused ? t("slider.play") : t("slider.pause")}
      className={`grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-solid border-white/40 bg-navy/40 p-0 text-white hover:bg-navy/60 ${className}`}
    >
      {paused ? (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
      )}
    </button>
  );
}
