"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import { useContactAuthDraft } from "@/hooks/useContactAuthDraft";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { decimalAmount } from "@/lib/minbar/numeric-input";

/**
 * The ambassadors block (design `hisanad.tsx`, `#ambassador`), left column.
 *
 * Ambassador pages are the dashboard's referrals (`/dashboard/referrals`, a `Referral`
 * code and name); donors cannot create one themselves. "Create your page" therefore opens
 * a request form that posts to the inbox (`POST /api/messages`, subject PARTNERSHIP) with a
 * structured body staff can act on. The endpoint takes signed-in senders only, so an
 * anonymous visitor signs in first and the draft is restored (`useContactAuthDraft`), as
 * on the contact form.
 */
type Draft = { name: string; contact: string; project: string; goal: string; message: string };
const EMPTY: Draft = { name: "", contact: "", project: "", goal: "", message: "" };

/** First line of the message body; staff filter on it. */
const REQUEST_TAG = "[#هي_السند ambassador request]";

export default function AmbassadorRequest({
  waqfHref,
  projects,
}: {
  waqfHref: string;
  projects: Array<{ slug: string; title: string }>;
}) {
  const t = useTranslations("sitePages.sheIsTheSupport.ambassador");
  const locale = useLocale();
  const { code } = useMinbarMoney();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft>(() => ({ ...EMPTY, project: projects[0]?.slug ?? "" }));
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const set = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }));

  const requireAuth = useContactAuthDraft((saved) => {
    const text = (key: keyof Draft) => (typeof saved[key] === "string" ? (saved[key] as string) : "");
    setDraft({ name: text("name"), contact: text("contact"), project: text("project"), goal: text("goal"), message: text("message") });
    setOpen(true);
  }, "ambassador");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    if (!requireAuth(draft)) return;
    setSending(true);
    setError(false);
    const contact = draft.contact.trim();
    const isEmail = contact.includes("@");
    const project = projects.find((p) => p.slug === draft.project);
    const goal = Number(draft.goal);
    const lines = [
      REQUEST_TAG,
      `Name: ${draft.name.trim()}`,
      `${isEmail ? "Email" : "Phone"}: ${contact}`,
      project ? `Project: ${project.title} (${project.slug})` : "",
      goal > 0 ? `Goal: ${goal} ${code}` : "",
      `Locale: ${locale}`,
      draft.message.trim() ? `\n${draft.message.trim()}` : "",
    ].filter(Boolean);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: "PARTNERSHIP", body: lines.join("\n"), locale, contactPhone: isEmail ? undefined : contact }),
      });
      if (!res.ok) throw new Error("send failed");
      setSent(true);
      try {
        track("ambassador_request_sent", { source: "she_is_the_support", locale });
      } catch {}
    } catch {
      /* Not delivered: the form stays filled in so the sender can press send again. */
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      <span className="font-bold text-pink">{t("kicker")}</span>
      <h2 className="text-[clamp(36px,4.2vw,50px)] font-bold leading-[1.05]">{t("title")}</h2>
      <p className="text-[17px] leading-[1.85] text-ink-body">{t("text")}</p>
      <div className="flex flex-wrap gap-2.5">
        <button type="button" aria-expanded={open} onClick={() => setOpen(true)} className="rounded-full bg-pink px-7 py-4 font-bold text-white">
          {t("create")}
        </button>
        <Link href={waqfHref} className="rounded-full border border-pink px-6 py-4 text-pink-deep">
          {t("waqfCircle")}
        </Link>
      </div>

      {open &&
        (sent ? (
          <div role="status" className="flex flex-col items-center gap-2.5 rounded-[28px] bg-white px-2.5 py-10 text-center">
            <b className="font-display text-[34px] text-pink">{t("sentTitle")}</b>
            <span className="text-ink-body">{t("sentText")}</span>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-[28px] bg-white p-[clamp(18px,3vw,32px)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <b className="font-display text-[26px]">{t("formTitle")}</b>
                <span className="text-sm text-ink-mute">{t("formNote")}</span>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="text-sm text-ink-mute">
                {t("close")}
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="site-label">
                {t("name")}
                <input required name="name" autoComplete="name" value={draft.name} onChange={(e) => set({ name: e.target.value })} className="site-field" />
              </label>
              <label className="site-label">
                {t("contact")}
                <input required name="contact" value={draft.contact} onChange={(e) => set({ contact: e.target.value })} className="site-field" />
              </label>
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {projects.length > 0 && (
                <label className="site-label">
                  {t("project")}
                  <select name="project" value={draft.project} onChange={(e) => set({ project: e.target.value })} className="site-field">
                    {projects.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label className="site-label">
                {t("goal", { currency: code })}
                <input name="goal" inputMode="decimal" dir="ltr" value={draft.goal} onChange={(e) => set({ goal: decimalAmount(e.target.value) })} className="site-field" />
              </label>
            </div>
            <label className="site-label">
              {t("message")}
              <textarea rows={3} name="message" value={draft.message} onChange={(e) => set({ message: e.target.value })} className="rounded-2xl border border-field p-3.5 outline-none focus:border-green" />
            </label>
            {error && (
              <p role="alert" className="text-sm font-bold text-danger">
                {t("error")}
              </p>
            )}
            <button disabled={sending} className="h-14 rounded-full bg-pink text-[17px] font-bold text-white hover:bg-pink-deep disabled:opacity-70">
              {sending ? t("sending") : t("send")}
            </button>
          </form>
        ))}
    </div>
  );
}
