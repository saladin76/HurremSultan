"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";

/**
 * "حذف الحساب" (checklist 111): one button, then a confirmation that says what goes and what stays.
 * The account's personal data is removed; donations and receipts stay, without the donor's name.
 */
export default function DeleteAccount() {
  const t = useTranslations("account.deleteAccount");
  const locale = useLocale();
  const [asking, setAsking] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState("");
  const confirm = async () => {
    setBusy(true); setError("");
    const response = await fetch("/api/users/me/account", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ confirm: true }) }).catch(() => null);
    const data = response ? await response.json().catch(() => null) : null;
    if (response?.ok) { await signOut({ callbackUrl: `/${locale}?account=closed` }); return; }
    setBusy(false);
    setError(data?.error === "ACTIVE_SUBSCRIPTIONS" ? t("activePlans") : t("failed"));
  };
  const button = { minHeight: 44, padding: "0 18px", borderRadius: 12, font: "inherit", fontSize: 14, fontWeight: 800, cursor: busy ? "wait" : "pointer" } as const;
  return (
    <section aria-labelledby="delete-account" style={{ display: "grid", gap: 10, padding: 18, borderRadius: 16, border: "1px solid #F0C9C2", background: "#FFF8F6" }}>
      <h3 id="delete-account" style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "#8A1F12" }}>{t("title")}</h3>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.85 }}>{t("body")}</p>
      {!asking ? (
        <button type="button" onClick={() => setAsking(true)} style={{ ...button, justifySelf: "start", border: "1px solid #C0392B", background: "#fff", color: "#8A1F12" }}>{t("button")}</button>
      ) : (
        <div role="alertdialog" aria-labelledby="delete-account-confirm" style={{ display: "grid", gap: 10, padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #F0C9C2" }}>
          <b id="delete-account-confirm" style={{ fontSize: 15 }}>{t("confirmTitle")}</b>
          <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.8 }}>{t("confirmBody")}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button type="button" disabled={busy} onClick={() => void confirm()} style={{ ...button, border: 0, background: "#B3261E", color: "#fff" }}>{busy ? t("deleting") : t("confirm")}</button>
            <button type="button" disabled={busy} onClick={() => { setAsking(false); setError(""); }} style={{ ...button, border: "1px solid var(--line)", background: "#fff", color: "var(--deep)" }}>{t("cancel")}</button>
          </div>
        </div>
      )}
      {error ? <p role="alert" style={{ margin: 0, fontSize: 13.5, fontWeight: 700, color: "#8A1F12" }}>{error}</p> : null}
    </section>
  );
}
