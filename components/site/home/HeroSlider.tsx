"use client";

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
  const rtl = locale === "ar";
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
      <section className="site-container mt-5 md:mt-7">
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
          className="relative flex h-[min(560px,128vw)] min-h-[460px] overflow-hidden rounded-[28px] bg-navy md:h-[540px] md:min-h-0"
        >
          {slides.map((slide, k) =>
            slide.image ? (
              <Image
                key={slide.id}
                src={slide.image}
                alt=""
                fill
                priority={k === 0}
                sizes="(max-width:1240px) 100vw, 1240px"
                className={`object-cover transition-opacity duration-700 ${k === index ? "opacity-100" : "opacity-0"}`}
              />
            ) : null,
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(0deg,rgba(23,62,72,.96)_0%,rgba(23,62,72,.6)_55%,rgba(23,62,72,.12)_100%)] md:bg-[linear-gradient(270deg,rgba(23,62,72,.92)_0%,rgba(23,62,72,.7)_38%,rgba(23,62,72,0)_70%)] md:ltr:bg-[linear-gradient(90deg,rgba(23,62,72,.92)_0%,rgba(23,62,72,.7)_38%,rgba(23,62,72,0)_70%)]"
          />

          <div
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={t("slider.position", { n: index + 1, total: count })}
            aria-live={running ? "off" : "polite"}
            className="relative flex w-full max-w-[620px] animate-hero-in motion-reduce:animate-none flex-col justify-end gap-3.5 p-6 pb-16 md:gap-4 md:p-14"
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
              {/* Phones: dots and the pause button along the bottom edge. */}
              <div className="absolute inset-x-6 bottom-5 flex items-center gap-2 md:hidden">
                {slides.map((slide, k) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={t("slider.goTo", { n: k + 1, title: slide.title })}
                    aria-current={k === index ? "true" : undefined}
                    onClick={() => go(k)}
                    className={`h-2 cursor-pointer rounded-full border-0 p-0 transition-all ${k === index ? "w-8 bg-white" : "w-2 bg-white/40"}`}
                  />
                ))}
                <PauseButton paused={paused || reducedMotion} onToggle={toggle} t={t} className="ms-auto" />
              </div>

              {/* Desktop: the design's numbered list, with the timer on the current one. */}
              <div className="absolute inset-y-7 end-7 hidden w-[300px] flex-col justify-center gap-1.5 md:flex">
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
                <PauseButton paused={paused || reducedMotion} onToggle={toggle} t={t} className="mt-1 self-end" />
              </div>
            </>
          ) : null}
        </div>

        {/* The design's trust strip: a pill over the slider's edge on desktop, chips on phones. */}
        <div className="relative z-[1] mx-auto -mt-6 hidden max-w-[1040px] flex-wrap justify-around gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-medium text-ink shadow-[0_8px_30px_rgba(23,62,72,.08)] md:flex">
          {trust.map((x) => <span key={x}><span aria-hidden="true" className="text-green">✓ </span>{x}</span>)}
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-2 text-[13px] text-ink md:hidden">
          {trust.slice(0, 3).map((x) => <span key={x} className="rounded-full bg-white px-3 py-1.5"><span aria-hidden="true" className="text-green">✓ </span>{x}</span>)}
        </div>
      </section>
    </SitePage>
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
