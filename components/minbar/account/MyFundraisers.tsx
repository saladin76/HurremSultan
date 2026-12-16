"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import FundraiserForm from "@/components/site/fundraisers/FundraiserForm";
import SitePage from "@/components/site/SitePage";

type Row = {
  code: string;
  displayName: string;
  title: string | null;
  message: string | null;
  goalUSD: number | null;
  active: boolean;
  raisedUSD: number;
  donors: number;
  href: string;
  project: { title: string; image: string | null; href: string | null } | null;
};

/** "صفحاتي لجمع التبرعات" (checklist 70): the donor's own pages, what each raised, edit and pause. */
export default function MyFundraisers() {
  const t = useTranslations("Fundraiser");
  const locale = useLocale();
  const { format } = useMinbarMoney();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);

  const load = useCallback(() => {
    fetch(`/api/fundraisers?locale=${encodeURIComponent(locale)}`, { cache: "no-store" })
      .then(async (r) => { if (!r.ok) throw new Error(); setRows((await r.json()).fundraisers); })
      .catch(() => setFailed(true));
  }, [locale]);
  useEffect(load, [load]);

  const toggle = async (row: Row) => {
    const r = await fetch(`/api/fundraisers/${row.code}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ active: !row.active }) }).catch(() => null);
    if (r?.ok) setRows((list) => list?.map((x) => (x.code === row.code ? { ...x, active: !row.active } : x)) ?? null);
  };

  if (failed) return <p role="alert">{t("errors.generic")}</p>;
  if (!rows) return <p role="status" aria-busy="true">{t("loading")}</p>;
  if (!rows.length) {
    return (
      <div style={{ padding: 20, borderRadius: 18, border: "1px dashed var(--line)", background: "#fff", display: "grid", gap: 8 }}>
        <b>{t("accountEmptyTitle")}</b>
        <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.8 }}>{t("accountEmpty")}</p>
      </div>
    );
  }
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 12 }}>
      {rows.map((row) => (
        <li key={row.code} style={{ display: "grid", gap: 10, padding: 14, borderRadius: 16, border: "1px solid var(--line)", background: "#fff" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {row.project?.image ? <img src={row.project.image} alt="" loading="lazy" style={{ width: 72, height: 54, objectFit: "cover", borderRadius: 10, flex: "0 0 auto" }} /> : null}
            <div style={{ minWidth: 0, display: "grid", gap: 2 }}>
              <b style={{ fontSize: 15, lineHeight: 1.5 }}>{row.title || row.project?.title || row.code}</b>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>
                {row.active ? t("statusActive") : t("statusPaused")} · {t("raisedLine", { amount: format(row.raisedUSD), count: row.donors })}
                {row.goalUSD ? ` · ${t("ofGoal", { goal: format(row.goalUSD) })}` : ""}
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <a href={row.href} style={{ display: "inline-flex", alignItems: "center", minHeight: 40, padding: "0 16px", borderRadius: 999, background: "var(--deep)", color: "#fff", fontSize: 13.5, fontWeight: 800, textDecoration: "none" }}>{t("openPage")}</a>
            <button type="button" onClick={() => setEditing(editing === row.code ? null : row.code)} aria-expanded={editing === row.code} style={{ minHeight: 40, padding: "0 16px", borderRadius: 999, border: "1px solid var(--line)", background: "#fff", font: "inherit", fontSize: 13.5, fontWeight: 700, cursor: "pointer" }}>{t("edit")}</button>
            <button type="button" onClick={() => void toggle(row)} style={{ minHeight: 40, padding: "0 16px", borderRadius: 999, border: "1px solid var(--line)", background: "#fff", font: "inherit", fontSize: 13.5, fontWeight: 700, cursor: "pointer" }}>{row.active ? t("pause") : t("reopen")}</button>
          </div>
          {editing === row.code ? (
            <SitePage>
              <FundraiserForm
                code={row.code}
                initial={{ displayName: row.displayName, title: row.title, message: row.message, goalUSD: row.goalUSD }}
                onSaved={() => { setEditing(null); load(); }}
              />
            </SitePage>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
