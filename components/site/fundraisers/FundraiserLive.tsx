"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { REFERRAL_COOKIE_NAME } from "@/lib/referral";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";

type Props = {
  code: string;
  projectHref: string;
  projectTitle: string;
  displayName: string;
  raisedUSD: number;
  goalUSD: number | null;
  donors: number;
};

/**
 * The fundraiser's side card: what this page has raised (in the visitor's currency),
 * the donate button and the share buttons. Opening the page credits the fundraiser
 * for 30 days, the same as following their `?ref=` link.
 */
export default function FundraiserLive({ code, projectHref, projectTitle, displayName, raisedUSD, goalUSD, donors }: Props) {
  const t = useTranslations("Fundraiser");
  const { format } = useMinbarMoney();
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.href.split(/[?#]/)[0]);
    try {
      document.cookie = `${REFERRAL_COOKIE_NAME}=${encodeURIComponent(code)}; path=/; max-age=${30 * 24 * 60 * 60}; SameSite=Lax`;
    } catch {
      /* cookies off: the donate link still carries ?ref= */
    }
  }, [code]);

  const pct = goalUSD ? Math.min(100, Math.round((raisedUSD / goalUSD) * 100)) : null;
  const donateHref = `${projectHref}?ref=${encodeURIComponent(code)}#pd-aside`;
  const shareText = t("shareText", { name: displayName, project: projectTitle });

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <aside aria-label={t("progressLabel")} className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm lg:sticky lg:top-28">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <b className="font-display text-[32px] leading-none">{format(raisedUSD)}</b>
        {goalUSD ? <span className="text-[15px] text-ink-body">{t("ofGoal", { goal: format(goalUSD) })}</span> : <span className="text-[15px] text-ink-body">{t("raisedHere")}</span>}
      </div>
      {pct !== null ? (
        <div>
          <div className="h-2.5 overflow-hidden rounded-full bg-green-mint" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={t("progressLabel")}>
            <div className="h-full rounded-full bg-green" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-sm font-bold text-green">{pct}%</p>
        </div>
      ) : null}
      <p className="m-0 text-[15px] text-ink-body">{donors > 0 ? t("donors", { count: donors }) : t("beFirst")}</p>
      <a href={donateHref} className="flex min-h-12 items-center justify-center rounded-xl bg-green px-5 text-[17px] font-bold text-white transition hover:bg-green-dark">
        {t("donate")}
      </a>
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center rounded-xl border border-green-line px-3 text-[15px] font-bold text-green"
        >
          {t("shareWhatsapp")}
        </a>
        <button type="button" onClick={copy} className="min-h-11 rounded-xl border border-green-line px-3 text-[15px] font-bold text-green">
          {copied ? t("copied") : t("copyLink")}
        </button>
      </div>
      <p className="m-0 text-[13px] leading-6 text-ink-mute" role="note">{t("creditNote")}</p>
      <span aria-live="polite" className="sr-only">{copied ? t("copied") : ""}</span>
    </aside>
  );
}
