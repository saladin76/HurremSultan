"use client";

import { useState, type FormEvent } from "react";
import { useSession } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";

type Initial = { displayName: string; title: string | null; message: string | null; goalUSD: number | null };

type Props = {
  /** New page for this project … */
  campaignId?: string;
  projectTitle?: string;
  projectSlug?: string;
  /** … or edit an existing page. */
  code?: string;
  initial?: Initial;
  onSaved?: () => void;
};

const LIMITS = { displayName: 60, title: 90, message: 600 };

/**
 * Create or edit a personal fundraising page. The goal is typed in the visitor's
 * currency and stored in USD, like every amount on the site.
 */
export default function FundraiserForm({ campaignId, projectTitle, projectSlug, code, initial, onSaved }: Props) {
  const t = useTranslations("Fundraiser");
  const locale = useLocale();
  const { data: session, status } = useSession();
  const { code: currency, rate, symbol } = useMinbarMoney();
  const [displayName, setDisplayName] = useState(initial?.displayName ?? "");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [message, setMessage] = useState(initial?.message ?? "");
  const [goal, setGoal] = useState(() => (initial?.goalUSD && rate ? String(Math.round(initial.goalUSD * rate)) : ""));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touchedName, setTouchedName] = useState(Boolean(initial));

  const shownName = touchedName ? displayName : displayName || session?.user?.name || "";

  if (status === "loading") return <p className="mt-6 text-ink-body" role="status">{t("loading")}</p>;
  if (status !== "authenticated") {
    const back = `/${locale}/f/start?project=${encodeURIComponent(projectSlug ?? "")}`;
    return (
      <div className="mt-6 rounded-3xl bg-white p-6">
        <p className="m-0 text-[16px] leading-8">{t("signInFirst")}</p>
        <a href={`/${locale}/auth/signin?callbackUrl=${encodeURIComponent(back)}`} className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-green px-6 font-bold text-white">
          {t("signIn")}
        </a>
      </div>
    );
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const name = shownName.trim();
    if (!name) return setError(t("errors.display-name-required"));
    const goalLocal = goal.trim() ? Number(goal.replace(/[, ]/g, "")) : null;
    const goalUSD = goalLocal != null && Number.isFinite(goalLocal) && rate ? goalLocal / rate : goalLocal;
    setBusy(true);
    try {
      const res = await fetch(code ? `/api/fundraisers/${code}` : "/api/fundraisers", {
        method: code ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ campaignId, displayName: name, title, message, goalUSD }),
      });
      const data = (await res.json().catch(() => ({}))) as { code?: string; error?: string };
      if (!res.ok) {
        const key = data.error && ["display-name-required", "too-long", "goal-out-of-range", "LIMIT"].includes(data.error) ? data.error : "generic";
        setError(t(`errors.${key}`));
        return;
      }
      if (code) onSaved?.();
      else if (data.code) window.location.assign(`/${locale}/f/${data.code}`);
    } catch {
      setError(t("errors.generic"));
    } finally {
      setBusy(false);
    }
  }

  const field = "mt-1 w-full rounded-xl border border-ivory-rule bg-white px-4 py-3 text-[16px] outline-none focus:border-green";
  return (
    <form onSubmit={submit} className="mt-6 flex flex-col gap-4 rounded-3xl bg-white p-6" noValidate>
      <label className="block">
        <span className="text-sm font-bold">{t("nameLabel")}</span>
        <input value={shownName} onChange={(e) => { setTouchedName(true); setDisplayName(e.target.value); }} maxLength={LIMITS.displayName} required className={field} autoComplete="name" />
        <span className="mt-1 block text-[13px] text-ink-mute">{t("nameHint")}</span>
      </label>
      <label className="block">
        <span className="text-sm font-bold">{t("titleLabel")}</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={LIMITS.title} className={field} placeholder={projectTitle ? t("titlePh", { project: projectTitle }) : undefined} />
      </label>
      <label className="block">
        <span className="text-sm font-bold">{t("messageLabel")}</span>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={LIMITS.message} rows={5} className={field} placeholder={t("messagePh")} />
        <span className="mt-1 block text-end text-[12px] text-ink-mute">{message.length}/{LIMITS.message}</span>
      </label>
      <label className="block">
        <span className="text-sm font-bold">{t("goalLabel", { currency })}</span>
        <span className="relative block">
          <input value={goal} onChange={(e) => setGoal(e.target.value.replace(/[^\d.,]/g, ""))} inputMode="decimal" className={field} placeholder={t("goalPh")} dir="ltr" />
          <span className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-ink-mute" aria-hidden="true">{symbol}</span>
        </span>
        <span className="mt-1 block text-[13px] text-ink-mute">{t("goalHint")}</span>
      </label>
      {error ? <p role="alert" className="m-0 font-bold text-[#B42318]">{error}</p> : null}
      <button type="submit" disabled={busy} className="min-h-12 rounded-xl bg-green px-6 text-[17px] font-bold text-white disabled:opacity-60">
        {busy ? t("saving") : code ? t("save") : t("create")}
      </button>
      <p className="m-0 text-[13px] leading-6 text-ink-mute">{t("privacyNote")}</p>
    </form>
  );
}
