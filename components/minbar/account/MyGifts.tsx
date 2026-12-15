"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { MyGift } from "@/lib/minbar/my-gifts";

/** "إهداءاتي" (checklist 110): every gift the donor gave, with its card, image, print file and certificate. */
export default function MyGifts() {
  const t = useTranslations("account.myGifts");
  const locale = useLocale();
  const [rows, setRows] = useState<MyGift[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/users/me/gifts?locale=${encodeURIComponent(locale)}`, { cache: "no-store", signal: controller.signal })
      .then(async (r) => { if (!r.ok) throw new Error(); setRows((await r.json()).gifts); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [locale]);
  const fmt = locale === "ar" ? "ar-u-nu-latn" : locale;
  const money = (v: number, c: string) => { try { return new Intl.NumberFormat(fmt, { style: "currency", currency: c, maximumFractionDigits: v % 1 ? 2 : 0 }).format(v); } catch { return `${v} ${c}`; } };
  const day = (iso: string) => new Intl.DateTimeFormat(fmt, { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
  const link = { display: "inline-flex", alignItems: "center", minHeight: 40, padding: "0 14px", borderRadius: 999, border: "1px solid var(--line)", background: "#fff", color: "var(--deep)", fontSize: 13.5, fontWeight: 700, textDecoration: "none" } as const;

  if (failed) return <p role="alert">{t("failed")}</p>;
  if (!rows) return <p role="status" aria-busy="true">{t("loading")}</p>;
  if (!rows.length) return (
    <div style={{ display: "grid", gap: 10, padding: 20, borderRadius: 18, border: "1px dashed var(--line)", background: "#fff" }}>
      <p style={{ margin: 0 }}>{t("empty")}</p>
      <a href={`/${locale}/gift`} style={{ ...link, justifySelf: "start" }}>{t("giveOne")}</a>
    </div>
  );
  return (
    <div style={{ display: "grid", gap: 14 }}>
      {rows.map((g) => (
        <article key={g.kind + g.id} style={{ display: "grid", gap: 10, padding: 18, borderRadius: 18, border: "1px solid var(--line)", background: "#fff" }}>
          <header style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <b style={{ fontSize: 16 }}>{t("to", { name: g.recipient })}</b>
            <span style={{ padding: "4px 12px", borderRadius: 999, fontSize: 12.5, fontWeight: 700, background: g.status === "scheduled" ? "var(--sand)" : "var(--brand-primary-soft)", color: "var(--deep)" }}>
              {g.status === "scheduled" && g.sendAt ? t("scheduled", { date: day(g.sendAt) }) : t(g.status)}
            </span>
          </header>
          <span style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, fontSize: 14 }}>
            <span>{g.title}</span>
            <b dir="ltr" style={{ unicodeBidi: "isolate", whiteSpace: "nowrap" }}>{money(g.amount, g.currency)}</b>
          </span>
          <span style={{ fontSize: 12.5, color: "var(--muted)" }}>{t("givenOn", { date: day(g.paidAt) })}</span>
          {g.status !== "scheduled" ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <a href={g.openUrl} style={link}>{t("open")}</a>
              <a href={`${g.cardUrl}&format=png`} download style={link}>{t("image")}</a>
              <a href={`${g.cardUrl}&format=pdf`} download style={link}>{t("print")}</a>
              <a href={g.certificateUrl} style={link}>{t("certificate")}</a>
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}
