"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

type Reminder = {
  id: string;
  cadence: "FRIDAY" | "MONTHLY";
  status: "ACTIVE" | "PAUSED" | "STOPPED" | "PENDING";
  currency: string;
  lines: Array<{ title?: string | null; amount: number }>;
  nextAt: string | null;
};
type Action = "pause" | "resume" | "stop" | "friday" | "monthly";

/**
 * The donor's giving reminders (checklist item 110, "تذكيراتي"): pause,
 * resume, switch between Friday and monthly, or stop. A reminder only ever
 * sends a payment link; nothing is charged.
 *
 * `token` set: the manage link of a reminder email (no sign-in needed).
 * Otherwise: the signed-in donor's own reminders.
 */
export default function ReminderManager({ token }: { token?: string }) {
  const t = useTranslations("reminders");
  const locale = useLocale();
  const formatIn = (amount: number, currency: string) => {
    try { return new Intl.NumberFormat(locale === "ar" ? "ar-u-nu-latn" : locale, { style: "currency", currency, maximumFractionDigits: amount % 1 ? 2 : 0 }).format(amount); }
    catch { return `${amount} ${currency}`; }
  };
  const [rows, setRows] = useState<Reminder[] | null>(null);
  const [invalid, setInvalid] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    const response = await fetch(token ? `/api/reminders/${encodeURIComponent(token)}` : "/api/users/me/reminders", { cache: "no-store" }).catch(() => null);
    const data = response?.ok ? await response.json().catch(() => null) : null;
    if (!data) { setInvalid(Boolean(token)); setRows([]); return; }
    setRows(token ? [data.reminder] : data.reminders);
  }, [token]);
  useEffect(() => { void load(); }, [load]);

  const act = async (row: Reminder, action: Action) => {
    setBusy(row.id + action);
    setNotice(null);
    const url = token ? `/api/reminders/${encodeURIComponent(token)}` : `/api/users/me/reminders/${row.id}`;
    const response = await fetch(url, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action }) }).catch(() => null);
    const data = response?.ok ? await response.json().catch(() => null) : null;
    setBusy(null);
    if (!data?.reminder) { setNotice(t("failed")); return; }
    setRows((list) => (list ?? []).map((r) => (r.id === row.id ? data.reminder : r)).filter((r) => token || r.status !== "STOPPED"));
    setNotice(t("saved"));
  };

  if (rows === null) return <p role="status" style={{ color: "var(--muted)" }}>…</p>;
  if (invalid) return <p role="alert" style={{ fontWeight: 700 }}>{t("invalid")}</p>;
  if (!rows.length) return <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>{t("empty")}</p>;

  const date = (iso: string) => new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : locale, { weekday: "long", day: "numeric", month: "long" }).format(new Date(iso));
  const pill = (on: boolean) => ({ minHeight: 40, padding: "0 16px", borderRadius: 999, border: `1px solid ${on ? "var(--red)" : "var(--line)"}`, background: on ? "var(--brand-primary-soft)" : "#fff", color: "var(--deep)", font: "inherit", fontSize: 13.5, fontWeight: 700, cursor: "pointer" } as const);

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.8, color: "var(--muted)" }}>{t("noCharge")}</p>
      {rows.map((row) => {
        const open = row.status === "ACTIVE" || row.status === "PAUSED";
        return (
          <article key={row.id} style={{ display: "grid", gap: 12, padding: 18, borderRadius: 18, border: "1px solid var(--line)", background: "#fff" }}>
            <header style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <b style={{ fontSize: 16 }}>{t("title")} · {t(row.cadence === "FRIDAY" ? "friday" : "monthly")}</b>
              <span style={{ padding: "4px 12px", borderRadius: 999, fontSize: 12.5, fontWeight: 700, background: row.status === "ACTIVE" ? "var(--brand-primary-soft)" : "var(--sand)", color: "var(--deep)" }}>{t(`status${row.status}`)}</span>
            </header>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 6 }}>
              {row.lines.map((line, i) => (
                <li key={i} style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 14 }}>
                  <span>{line.title}</span>
                  <b dir="ltr" style={{ unicodeBidi: "isolate", whiteSpace: "nowrap" }}>{formatIn(line.amount, row.currency)}</b>
                </li>
              ))}
            </ul>
            {row.status === "ACTIVE" && row.nextAt ? <span style={{ fontSize: 13, color: "var(--muted)" }}>{t("nextOn", { date: date(row.nextAt) })}</span> : null}
            {open ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(["friday", "monthly"] as const).map((c) => (
                  <button key={c} type="button" aria-pressed={(c === "friday") === (row.cadence === "FRIDAY")} disabled={!!busy} onClick={() => act(row, c)} style={pill((c === "friday") === (row.cadence === "FRIDAY"))}>{t(c)}</button>
                ))}
                <span style={{ flex: "1 1 auto" }} />
                <button type="button" disabled={!!busy} onClick={() => act(row, row.status === "ACTIVE" ? "pause" : "resume")} style={pill(false)}>{t(row.status === "ACTIVE" ? "pause" : "resume")}</button>
                <button type="button" disabled={!!busy} onClick={() => act(row, "stop")} style={{ ...pill(false), color: "var(--muted)" }}>{t("stop")}</button>
              </div>
            ) : null}
          </article>
        );
      })}
      {notice ? <p role="status" style={{ margin: 0, fontSize: 13.5, fontWeight: 700 }}>{notice}</p> : null}
    </div>
  );
}
