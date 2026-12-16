"use client";

import { type FormEvent, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import { useContactAuthDraft } from "@/hooks/useContactAuthDraft";
import type { MessageSubject } from "@/lib/messages/subjects";
import { cn } from "@/lib/utils";

/**
 * The contact form (design `components/pages/contact-form.tsx`).
 *
 * It posts to the site's real inbox, `POST /api/messages`, which the dashboard's
 * Messages screen reads. That endpoint takes signed-in senders only, so an anonymous
 * visitor is sent to sign in first and the draft is restored on return
 * (`useContactAuthDraft`), as before.
 *
 * The design's six topics map onto the inbox's subject enum; the chosen topic's label is
 * also written at the top of the message so the reader still sees it.
 */
const TOPICS: ReadonlyArray<{ key: string; subject: MessageSubject; askRef: boolean }> = [
  { key: "topicDonation", subject: "DONATION_ISSUE", askRef: true },
  { key: "topicReceipt", subject: "DONATION_ISSUE", askRef: true },
  { key: "topicZakat", subject: "GENERAL", askRef: false },
  { key: "topicVolunteer", subject: "VOLUNTEERING", askRef: false },
  { key: "topicPartnership", subject: "PARTNERSHIP", askRef: false },
  { key: "topicOther", subject: "GENERAL", askRef: false },
];

type Draft = { topic: number; name: string; contact: string; ref: string; message: string };
const EMPTY: Draft = { topic: 0, name: "", contact: "", ref: "", message: "" };

export default function ContactForm() {
  const t = useTranslations("sitePages.contact");
  const locale = useLocale();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const topic = TOPICS[draft.topic] ?? TOPICS[0];
  const set = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }));

  const requireAuth = useContactAuthDraft((saved) => {
    setDraft({
      topic: typeof saved.topic === "number" ? saved.topic : 0,
      name: typeof saved.name === "string" ? saved.name : "",
      contact: typeof saved.contact === "string" ? saved.contact : "",
      ref: typeof saved.ref === "string" ? saved.ref : "",
      message: typeof saved.message === "string" ? saved.message : "",
    });
  });

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    if (!requireAuth(draft)) return;
    setSending(true);
    setError(false);
    const contact = draft.contact.trim();
    const isEmail = contact.includes("@");
    const lines = [
      `[${t(topic.key)}]`,
      `${t("name")}: ${draft.name.trim()}`,
      isEmail ? `${t("contact")}: ${contact}` : "",
      topic.askRef && draft.ref.trim() ? `${t("ref")}: ${draft.ref.trim()}` : "",
      "",
      draft.message.trim(),
    ].filter((line, i) => line !== "" || i === 4);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: topic.subject, body: lines.join("\n"), locale, contactPhone: isEmail ? undefined : contact }),
      });
      if (!res.ok) throw new Error("send failed");
      setSent(true);
      try {
        track("contact_message_sent", { source: "site_contact", subject: topic.subject, locale });
      } catch {}
    } catch {
      /* Not delivered: the form stays filled in so the sender can press send again. */
      setError(true);
      try {
        track("contact_message_failed", { source: "site_contact", subject: topic.subject, locale });
      } catch {}
    } finally {
      setSending(false);
    }
  };

  if (sent)
    return (
      <div className="flex flex-col items-center gap-2.5 rounded-[28px] bg-white px-2.5 py-12 text-center">
        <b className="font-display text-[34px] text-green">{t("sentTitle")}</b>
        <span className="text-ink-body">{t("sentText")}</span>
        <button type="button" onClick={() => { setDraft(EMPTY); setSent(false); }} className="text-ink-mute">
          {t("another")}
        </button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-[28px] bg-white p-[clamp(18px,3vw,32px)]">
      <b className="font-display text-[28px]">{t("formTitle")}</b>
      <span className="text-sm">{t("about")}</span>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("about")}>
        {TOPICS.map((option, i) => (
          <button key={option.key} type="button" role="radio" aria-checked={i === draft.topic} onClick={() => set({ topic: i })} className={cn("h-10 rounded-full px-3.5 text-sm", i === draft.topic ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white")}>
            {t(option.key)}
          </button>
        ))}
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
      {topic.askRef && (
        <label className="site-label">
          {t("ref")}
          <input name="ref" dir="ltr" value={draft.ref} onChange={(e) => set({ ref: e.target.value })} className="site-field" />
        </label>
      )}
      <label className="site-label">
        {t("message")}
        <textarea required minLength={3} rows={5} name="message" value={draft.message} onChange={(e) => set({ message: e.target.value })} className="rounded-2xl border border-field p-3.5 outline-none focus:border-green" />
      </label>
      {error && <p role="alert" className="text-sm font-bold text-danger">{t("error")}</p>}
      <button disabled={sending} className="h-14 rounded-full bg-green text-[17px] font-bold text-white hover:bg-green-dark disabled:opacity-70">
        {sending ? t("sending") : t("send")}
      </button>
    </form>
  );
}
