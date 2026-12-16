"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

/**
 * The footer's newsletter signup (double opt-in, `lib/newsletter/service.ts`).
 * The answer is the same for a known or a new address: "check your inbox".
 */
export default function FooterNewsletter() {
  const t = useTranslations("newsletter");
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "invalid" | "failed">("idle");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (state === "busy") return;
    setState("busy");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, locale, website }),
    }).catch(() => null);
    setState(response?.ok ? "sent" : response?.status === 400 ? "invalid" : "failed");
  };

  return (
    <section aria-labelledby="footer-newsletter-title" className="mia-foot-news">
      <div>
        <h2 id="footer-newsletter-title">{t("title")}</h2>
        <p>{t("lead")}</p>
      </div>
      {state === "sent" ? (
        <p role="status" className="mia-foot-news__done">{t("sent")}</p>
      ) : (
        <form onSubmit={submit} noValidate>
          <label className="mia-sr" htmlFor="footer-newsletter-email">{t("emailLabel")}</label>
          <input
            id="footer-newsletter-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (state !== "busy") setState("idle"); }}
            placeholder={t("emailLabel")}
            aria-invalid={state === "invalid"}
            aria-describedby={state === "invalid" || state === "failed" ? "footer-newsletter-error" : undefined}
          />
          {/* Left empty by people; bots fill it. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="mia-foot-news__trap" value={website} onChange={(e) => setWebsite(e.target.value)} />
          <button type="submit" disabled={state === "busy"}>{t("subscribe")}</button>
          {state === "invalid" || state === "failed" ? (
            <p id="footer-newsletter-error" role="alert" className="mia-foot-news__error">{state === "invalid" ? t("invalidEmail") : t("failed")}</p>
          ) : null}
        </form>
      )}
    </section>
  );
}
