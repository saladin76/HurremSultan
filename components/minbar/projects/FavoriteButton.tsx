"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";

/** The heart on a project page: saves the project to the donor's favourites (checklist 110). */
export default function FavoriteButton({ campaignId }: { campaignId: string }) {
  const t = useTranslations("ProjectExtras");
  const locale = useLocale();
  const { status } = useSession();
  const [on, setOn] = useState(false), [busy, setBusy] = useState(false);
  useEffect(() => {
    if (status !== "authenticated") return;
    const controller = new AbortController();
    fetch(`/api/users/me/favorites?campaignId=${encodeURIComponent(campaignId)}`, { cache: "no-store", signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null)).then((d) => { if (d) setOn(Boolean(d.on)); }).catch(() => {});
    return () => controller.abort();
  }, [status, campaignId]);
  const toggle = async () => {
    if (status !== "authenticated") {
      window.location.assign(`/${locale}/auth/signin?callbackUrl=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    setBusy(true);
    const next = !on;
    const r = await fetch("/api/users/me/favorites", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ campaignId, on: next }) }).catch(() => null);
    if (r?.ok) setOn(next);
    setBusy(false);
  };
  return (
    <button type="button" onClick={() => void toggle()} disabled={busy} aria-pressed={on} aria-label={on ? t("removeFavorite") : t("saveFavorite")} title={on ? t("removeFavorite") : t("saveFavorite")}
      style={{ position: "absolute", insetInlineEnd: 16, top: 16, width: 44, height: 44, display: "grid", placeItems: "center", borderRadius: 999, border: 0, background: "rgba(255,255,255,.92)", boxShadow: "0 4px 14px rgba(0,0,0,.18)", cursor: busy ? "wait" : "pointer", color: on ? "#B3261E" : "#173E48" }}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
        <path d="M12 21s-7-4.4-9.3-9C1.2 8.6 3.2 5 6.6 5c2 0 3.4 1.2 5.4 3.4C14 6.2 15.4 5 17.4 5c3.4 0 5.4 3.6 3.9 7-2.3 4.6-9.3 9-9.3 9z" />
      </svg>
    </button>
  );
}
