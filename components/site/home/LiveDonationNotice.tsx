"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import type { PublicTickerEntry } from "@/lib/donations/public-ticker-display";
import { withLatn } from "@/lib/i18n/latn";
import { fill } from "./fill";

export interface LiveDonationLabels {
  /** "{name} gave {amount}" (raw message). */
  donated: string;
  close: string;
  label: string;
}

const DISMISS_KEY = "mia_live_donations_closed";
const POLL_MS = 30_000;
const SHOW_MS = 6_000;
const GAP_MS = 9_000;

/**
 * Live donations notice (checklist item 61): real, confirmed donations only. It reads the
 * ticker feed and shows its DONATION entries (paid, with a masked name), one at a time;
 * made-up names and community entries the old ticker could show are never used. The close
 * button hides it for the rest of the visit. Nothing shows when the dashboard's ticker is
 * off or no real donation has come in.
 */
export default function LiveDonationNotice({ labels }: { labels: LiveDonationLabels }) {
  const locale = useLocale();
  const [shown, setShown] = useState<PublicTickerEntry | null>(null);
  const [closed, setClosed] = useState(true);
  const queue = useRef<PublicTickerEntry[]>([]);
  const seen = useRef(new Set<string>());

  useEffect(() => {
    try { setClosed(sessionStorage.getItem(DISMISS_KEY) === "1"); } catch { setClosed(false); }
  }, []);

  useEffect(() => {
    if (closed) return;
    let stopped = false;
    const load = async () => {
      try {
        const response = await fetch("/api/live-donation-ticker", { cache: "no-store" });
        const feed = response.ok ? await response.json() : null;
        const entries: PublicTickerEntry[] = Array.isArray(feed?.entries) ? feed.entries : [];
        for (const entry of entries) {
          if (entry.source !== "DONATION" || !entry.amount || !entry.currency || seen.current.has(entry.key)) continue;
          seen.current.add(entry.key);
          queue.current.push(entry);
        }
      } catch { /* the notice is optional; a failed read shows nothing */ }
    };
    let hide: number | undefined;
    const next = () => {
      if (stopped) return;
      const entry = document.hidden ? undefined : queue.current.shift();
      if (entry) {
        setShown(entry);
        hide = window.setTimeout(() => setShown(null), SHOW_MS);
      }
      timer = window.setTimeout(next, entry ? SHOW_MS + GAP_MS : 3_000);
    };
    let timer = window.setTimeout(next, 4_000);
    void load();
    const poll = window.setInterval(() => { if (!document.hidden) void load(); }, POLL_MS);
    return () => { stopped = true; window.clearTimeout(timer); window.clearTimeout(hide); window.clearInterval(poll); };
  }, [closed]);

  if (closed || !shown) return null;

  let amount = "";
  try {
    amount = new Intl.NumberFormat(withLatn(locale), { style: "currency", currency: shown.currency!, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(shown.amount!);
  } catch {
    amount = `${shown.amount} ${shown.currency}`;
  }

  const close = () => {
    setClosed(true);
    try { sessionStorage.setItem(DISMISS_KEY, "1"); } catch { /* private mode */ }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[150px] z-[96] flex justify-center px-4 lg:bottom-[104px]" role="status" aria-label={labels.label}>
      <div className="pointer-events-auto flex max-w-[360px] items-center gap-3 rounded-2xl bg-white py-2.5 pe-2 ps-4 text-[15px] shadow-lift motion-safe:animate-hero-in">
        <span aria-hidden="true" className="h-2.5 w-2.5 flex-none rounded-full bg-green" />
        <span className="min-w-0 flex-1 truncate">{fill(labels.donated, locale, { name: shown.name, amount })}</span>
        <button type="button" onClick={close} aria-label={labels.close} className="grid h-8 w-8 flex-none place-items-center rounded-full text-ink-mute hover:bg-ivory">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>
  );
}
