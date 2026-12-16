"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { QURBANI_SEASON } from "@/lib/minbar/qurbani-season";

/** Days, hours, minutes, seconds left; "—" until mounted (the server's clock is not the visitor's). */
function useCountdown(target: string): string[] {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (now === null) return ["—", "—", "—", "—"];
  const d = Math.max(0, new Date(target).getTime() - now) / 1000;
  return [Math.floor(d / 86400), Math.floor((d % 86400) / 3600), Math.floor((d % 3600) / 60), Math.floor(d % 60)].map(String);
}

/** The Hijri year of the Eid date, formatted on the client only (avoids a hydration mismatch). */
function useHijriYear(date: string): string | null {
  const [year, setYear] = useState<string | null>(null);
  useEffect(() => {
    try {
      const parts = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-nu-latn", { year: "numeric" }).formatToParts(new Date(date));
      setYear(parts.find((p) => p.type === "year")?.value ?? null);
    } catch {
      setYear(null);
    }
  }, [date]);
  return year;
}

/**
 * The hero of the qurbani page (design `components/pages/qurbani.tsx`): the title, the
 * calls to action and the countdown to the Eid (`QURBANI_SEASON`, a placeholder until the
 * date is a dashboard setting).
 */
export default function QurbaniHero({ report }: { report: { title: string; href: string } | null }) {
  const t = useTranslations("sitePages.qurbani");
  const cd = useCountdown(QURBANI_SEASON.eid);
  const year = useHijriYear(QURBANI_SEASON.eid);
  const units = [t("unitDay"), t("unitHour"), t("unitMinute"), t("unitSecond")];

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <svg aria-hidden viewBox="0 0 1440 520" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0 440 C 360 320, 760 520, 1440 370" fill="none" className="stroke-gold-soft" strokeOpacity=".3" strokeWidth="2.5" />
        <path d="M0 480 C 420 380, 900 540, 1440 410" fill="none" className="stroke-pink" strokeOpacity=".3" strokeWidth="2.5" />
      </svg>
      <div className="site-container relative grid grid-cols-1 items-center gap-10 pb-14 pt-10 md:pb-20 md:pt-20 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-4">
          <span className="font-bold text-gold-soft">{year ? t("kicker", { year }) : t("kickerNoYear")}</span>
          <h1 className="text-[clamp(46px,6.4vw,88px)] font-extrabold leading-[.98]">
            {t("titleLine1")}
            <br />
            <span className="text-gold-soft">{t("titleAccent")}</span>
            {t("titleRest")}
          </h1>
          <p className="max-w-[560px] text-[clamp(16px,1.5vw,19px)] leading-[1.85] text-navy-soft">{t("lead")}</p>
          <div className="flex flex-wrap gap-2.5">
            <a href="#pick" className="rounded-full bg-gold-soft px-7 py-4 font-bold text-ink">
              {t("ctaPick")}
            </a>
            {report ? (
              <a href={report.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-navy-line px-6 py-4">
                {report.title}
              </a>
            ) : null}
          </div>
        </div>
        <div className="flex flex-col gap-3.5 rounded-[28px] border border-white/15 bg-white/[.06] p-6">
          <span className="text-navy-soft">{t("countdownTitle")}</span>
          <div className="grid grid-cols-4 gap-2.5">
            {units.map((u, i) => (
              <div key={i} className="rounded-[18px] bg-white py-3.5 text-center text-ink">
                <b className="font-display text-[clamp(30px,4vw,44px)] leading-none">{cd[i]}</b>
                <div className="text-xs text-ink-mute">{u}</div>
              </div>
            ))}
          </div>
          <span className="text-[13px] text-navy-mute">
            {t("eidDate", { year: year ?? "—" })} · {t("deadlineNote", { deadline: t("deadline") })}
          </span>
        </div>
      </div>
    </section>
  );
}
