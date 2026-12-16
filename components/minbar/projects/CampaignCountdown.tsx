"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { withLatn } from "@/lib/i18n/latn";
import { timeLeft } from "@/lib/minbar/countdown";

/**
 * The countdown of a seasonal campaign (checklist 92): shown on the project page while
 * the campaign's end date (`Campaign.endsAt`, set in the dashboard) is ahead, and gone
 * once it has passed. It renders only after mount, so the server's clock and the
 * visitor's never disagree in the HTML; it ticks once a minute.
 */
export default function CampaignCountdown({ endsAt }: { endsAt: string }) {
  const t = useTranslations("projects.countdown");
  const locale = useLocale();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const end = new Date(endsAt);
  const left = now ? timeLeft(end, now) : null;
  if (!left) return null;

  const number = new Intl.NumberFormat(withLatn(locale));
  const parts = [
    { key: "days", value: left.days },
    { key: "hours", value: left.hours },
    { key: "minutes", value: left.minutes },
  ] as const;
  const date = new Intl.DateTimeFormat(withLatn(locale), { dateStyle: "long", timeZone: "Europe/Istanbul" }).format(end);

  return (
    <div
      role="timer"
      aria-label={t("aria", {
        parts: new Intl.ListFormat(withLatn(locale), { type: "conjunction" }).format(
          parts.map((part) => `${number.format(part.value)} ${t(part.key, { count: part.value })}`),
        ),
      })}
      style={{ display: "grid", gap: 8, padding: "12px 14px", borderRadius: 12, background: "rgba(176,138,62,.1)", border: "1px solid rgba(176,138,62,.28)" }}
    >
      <span style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", fontSize: 12.5, fontWeight: 800, color: "var(--deep)" }}>
        <span>{t("title")}</span>
        <span style={{ color: "var(--muted)" }}>{t("until", { date })}</span>
      </span>
      <span aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 8 }}>
        {parts.map((part) => (
          <span key={part.key} style={{ display: "grid", justifyItems: "center", gap: 2, padding: "6px 4px", borderRadius: 10, background: "#fff" }}>
            <b dir="ltr" style={{ fontSize: 20, fontWeight: 900, color: "var(--deep)", fontVariantNumeric: "tabular-nums" }}>{number.format(part.value)}</b>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--muted)" }}>{t(part.key, { count: part.value })}</span>
          </span>
        ))}
      </span>
    </div>
  );
}
