"use client";

import { type FormEvent, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import { useContactAuthDraft } from "@/hooks/useContactAuthDraft";
import { cn } from "@/lib/utils";

/**
 * The volunteer application (design `components/pages/volunteer-form.tsx`).
 *
 * It posts to the site's real inbox, `POST /api/messages`, under the `VOLUNTEERING` subject,
 * which the dashboard's Messages screen reads. That endpoint takes signed-in senders only,
 * so an anonymous visitor is sent to sign in first and the draft is restored on return
 * (`useContactAuthDraft`). The inbox has a phone column (`contactPhone`) but none for the
 * other answers, so every field is written into the message body, one labelled line each.
 *
 * The design's optional attachment (criminal record / proof of residence) is not built:
 * `/api/upload` takes images only and stores them in the public campaign-photo folder, and
 * `/api/upload/document` is dashboard-only, so neither is fit for private documents sent by
 * the public.
 */
const AREAS = ["field", "office", "social", "education", "logistics", "other"] as const;
const KINDS = ["active", "representative"] as const;
const EDU = ["literate", "primary", "secondary", "university", "masters", "phd"] as const;
const SOURCES = ["whatsapp", "telegram", "bip", "x", "instagram", "facebook", "linkedin", "ad", "friends", "other"] as const;

type Draft = {
  area: number;
  kind: number;
  name: string;
  phone: string;
  email: string;
  birth: string;
  city: string;
  job: string;
  edu: string;
  langs: string;
  source: string;
  wa: boolean;
  notes: string;
};
const EMPTY: Draft = { area: 0, kind: 0, name: "", phone: "", email: "", birth: "", city: "", job: "", edu: "", langs: "", source: "", wa: true, notes: "" };

const str = (v: unknown) => (typeof v === "string" ? v : "");
const idx = (v: unknown, max: number) => (typeof v === "number" && v >= 0 && v < max ? v : 0);

export default function VolunteerForm() {
  const t = useTranslations("sitePages.getInvolved.form");
  const locale = useLocale();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const set = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }));
  const areaLabel = t(`areas.${AREAS[draft.area]}`);

  const requireAuth = useContactAuthDraft((saved) => {
    setDraft({
      area: idx(saved.area, AREAS.length),
      kind: idx(saved.kind, KINDS.length),
      name: str(saved.name),
      phone: str(saved.phone),
      email: str(saved.email),
      birth: str(saved.birth),
      city: str(saved.city),
      job: str(saved.job),
      edu: (EDU as readonly string[]).includes(str(saved.edu)) ? str(saved.edu) : "",
      langs: str(saved.langs),
      source: (SOURCES as readonly string[]).includes(str(saved.source)) ? str(saved.source) : "",
      wa: typeof saved.wa === "boolean" ? saved.wa : true,
      notes: str(saved.notes),
    });
  }, "volunteer");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    if (!requireAuth(draft)) return;
    setSending(true);
    setError(false);
    const kind = KINDS[draft.kind];
    const lines = [
      `${t("area")}: ${areaLabel}`,
      `${t("kind")}: ${t(`kinds.${kind}.title`)} (${t(`kinds.${kind}.sub`)})`,
      `${t("name")}: ${draft.name.trim()}`,
      `${t("phone")}: ${draft.phone.trim()}`,
      `${t("email")}: ${draft.email.trim()}`,
      `${t("birth")}: ${draft.birth}`,
      `${t("city")}: ${draft.city.trim()}`,
      `${t("job")}: ${draft.job.trim()}`,
      `${t("edu")}: ${draft.edu ? t(`eduLevels.${draft.edu}`) : "-"}`,
      `${t("langs")}: ${draft.langs.trim() || "-"}`,
      `${t("source")} ${draft.source ? t(`sources.${draft.source}`) : "-"}`,
      `${t("whatsappGroups")}: ${draft.wa ? t("yes") : t("no")}`,
      draft.notes.trim() ? `\n${t("notes")}:\n${draft.notes.trim()}` : "",
    ].filter(Boolean);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: "VOLUNTEERING", body: lines.join("\n"), locale, contactPhone: draft.phone.trim() || undefined }),
      });
      if (!res.ok) throw new Error("send failed");
      setSent(true);
      try {
        track("volunteer_application_sent", { source: "site_get_involved", area: AREAS[draft.area], locale });
      } catch {}
    } catch {
      /* Not delivered: the form stays filled in so the applicant can press send again. */
      setError(true);
      try {
        track("volunteer_application_failed", { source: "site_get_involved", locale });
      } catch {}
    } finally {
      setSending(false);
    }
  };

  if (sent)
    return (
      <div className="flex flex-col items-center gap-2.5 rounded-[28px] bg-white px-2.5 py-10 text-center">
        <b className="font-display text-[34px] text-green">{t("sentTitle")}</b>
        <span className="text-ink-body">{t("sentText")}</span>
        <button type="button" onClick={() => { setDraft(EMPTY); setSent(false); }} className="text-ink-mute">
          {t("another")}
        </button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-[28px] bg-white p-[clamp(18px,3vw,32px)] shadow-[0_16px_50px_rgba(23,62,72,.06)]">
      <span className="text-[15px] font-bold">{t("area")} *</span>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("area")}>
        {AREAS.map((key, i) => (
          <button key={key} type="button" role="radio" aria-checked={i === draft.area} onClick={() => set({ area: i })} className={cn("h-[42px] rounded-full px-4 text-sm", i === draft.area ? "bg-blue font-bold text-white" : "border border-field bg-white")}>
            {t(`areas.${key}`)}
          </button>
        ))}
      </div>
      <span className="text-[15px] font-bold">{t("kind")} *</span>
      <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label={t("kind")}>
        {KINDS.map((key, i) => (
          <button key={key} type="button" role="radio" aria-checked={i === draft.kind} onClick={() => set({ kind: i })} className={cn("flex flex-col items-start gap-0.5 rounded-2xl px-3.5 py-3 text-start", i === draft.kind ? "border-2 border-blue bg-blue-soft text-blue" : "border border-ivory-line bg-white")}>
            <b className="font-display text-lg">{t(`kinds.${key}.title`)}</b>
            <span className="text-xs opacity-85">{t(`kinds.${key}.sub`)}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="site-label">
          {t("name")} *
          <input required name="name" autoComplete="name" value={draft.name} onChange={(e) => set({ name: e.target.value })} className="site-field" />
        </label>
        <label className="site-label">
          {t("phone")} *
          <input required name="phone" type="tel" dir="ltr" placeholder="+90" autoComplete="tel" value={draft.phone} onChange={(e) => set({ phone: e.target.value })} className="site-field" />
        </label>
        <label className="site-label">
          {t("email")} *
          <input required name="email" type="email" dir="ltr" autoComplete="email" value={draft.email} onChange={(e) => set({ email: e.target.value })} className="site-field" />
        </label>
        <label className="site-label">
          {t("birth")} *
          <input required name="birth" type="date" value={draft.birth} onChange={(e) => set({ birth: e.target.value })} className="site-field" />
        </label>
        <label className="site-label">
          {t("city")} *
          <input required name="city" value={draft.city} onChange={(e) => set({ city: e.target.value })} className="site-field" />
        </label>
        <label className="site-label">
          {t("job")} *
          <input required name="job" value={draft.job} onChange={(e) => set({ job: e.target.value })} className="site-field" />
        </label>
        <label className="site-label">
          {t("edu")} *
          <select required name="edu" value={draft.edu} onChange={(e) => set({ edu: e.target.value })} className="site-field">
            <option value="" disabled>{t("choose")}</option>
            {EDU.map((key) => <option key={key} value={key}>{t(`eduLevels.${key}`)}</option>)}
          </select>
        </label>
        <label className="site-label">
          {t("langs")}
          <input name="langs" value={draft.langs} onChange={(e) => set({ langs: e.target.value })} className="site-field" />
        </label>
      </div>
      <label className="site-label">
        {t("source")} *
        <select required name="source" value={draft.source} onChange={(e) => set({ source: e.target.value })} className="site-field">
          <option value="" disabled>{t("choose")}</option>
          {SOURCES.map((key) => <option key={key} value={key}>{t(`sources.${key}`)}</option>)}
        </select>
      </label>
      <label className="flex items-center gap-2.5 text-[15px]">
        <input type="checkbox" checked={draft.wa} onChange={() => set({ wa: !draft.wa })} className="h-5 w-5 accent-green" />
        {t("whatsappGroups")}
      </label>
      <label className="site-label">
        {t("notes")}
        <textarea rows={3} name="notes" value={draft.notes} onChange={(e) => set({ notes: e.target.value })} className="rounded-2xl border border-field p-3.5 outline-none focus:border-green" />
      </label>
      {error && <p role="alert" className="text-sm font-bold text-danger">{t("error")}</p>}
      <button disabled={sending} className="h-14 rounded-full bg-blue text-[17px] font-bold text-white disabled:opacity-50">
        {sending ? t("sending") : t("submit", { area: areaLabel })}
      </button>
    </form>
  );
}
