"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

type Favorite = { campaignId: string; title: string; image: string | null; href: string };

/** "المفضلة" (checklist 110): the projects the donor saved with the heart on a project page. */
export default function MyFavorites() {
  const t = useTranslations("account.favorites");
  const locale = useLocale();
  const [rows, setRows] = useState<Favorite[] | null>(null), [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/users/me/favorites?locale=${encodeURIComponent(locale)}`, { cache: "no-store", signal: controller.signal })
      .then(async (r) => { if (!r.ok) throw new Error(); setRows((await r.json()).favorites); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [locale]);
  const remove = async (id: string) => {
    const r = await fetch("/api/users/me/favorites", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ campaignId: id, on: false }) }).catch(() => null);
    if (r?.ok) setRows((list) => list?.filter((f) => f.campaignId !== id) ?? null);
  };
  if (failed) return <p role="alert">{t("failed")}</p>;
  if (!rows) return <p role="status" aria-busy="true">{t("loading")}</p>;
  if (!rows.length) return <p style={{ margin: 0, padding: 20, borderRadius: 18, border: "1px dashed var(--line)", background: "#fff" }}>{t("empty")}</p>;
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))", gap: 12 }}>
      {rows.map((f) => (
        <li key={f.campaignId} style={{ display: "grid", gap: 8, padding: 10, borderRadius: 16, border: "1px solid var(--line)", background: "#fff" }}>
          <a href={f.href} style={{ display: "grid", gap: 8, color: "inherit", textDecoration: "none" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {f.image ? <img src={f.image} alt="" loading="lazy" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 10 }} /> : null}
            <b style={{ fontSize: 14.5, lineHeight: 1.5 }}>{f.title}</b>
          </a>
          <div style={{ display: "flex", gap: 8 }}>
            <a href={f.href} style={{ flex: "1 1 auto", display: "inline-flex", justifyContent: "center", alignItems: "center", minHeight: 40, borderRadius: 999, background: "var(--deep)", color: "#fff", fontSize: 13.5, fontWeight: 800, textDecoration: "none" }}>{t("donate")}</a>
            <button type="button" onClick={() => void remove(f.campaignId)} style={{ minHeight: 40, padding: "0 14px", borderRadius: 999, border: "1px solid var(--line)", background: "#fff", color: "var(--deep)", font: "inherit", fontSize: 13.5, fontWeight: 700, cursor: "pointer" }}>{t("removeShort")}</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
