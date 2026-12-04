"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { addToCart } from "@/lib/minbar/cart";
import { miaPath } from "@/lib/minbar/routes";
import { WAQF_PURPOSES, WAQF_UNIT_PRICE_USD, type WaqfPurpose } from "@/lib/minbar/waqf";
import { cn } from "@/lib/utils";

/** The design's icon for each purpose (24×24 stroke paths). */
const ICONS: Record<WaqfPurpose, string> = {
  water: "M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z",
  mosque: "M4 21V11a8 8 0 0 1 16 0v10M2 21h20M12 3v2M9 21v-5a3 3 0 0 1 6 0v5",
  quran: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h7",
  food: "M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4",
  education: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
};
const SHARES = [1, 2, 5, 10] as const;
const WHO = ["self", "parents", "soul", "gift"] as const;

/** Server-side unit price: the order API prices waqf lines from the same constant. */
const PRICE = WAQF_UNIT_PRICE_USD.share;

/**
 * The waqf designer (`#build`) of the approved design: purpose, number of shares and on
 * whose behalf, with the plaque taking shape beside it. Submitting adds one waqf row to
 * the cart, built like the older waqf page's (`typeKey: "waqf"`, unit "share"), and opens
 * the cart. The plaque line ("on behalf of …") becomes the row's `onBehalf`; the endower
 * is the signed-in donor's name when there is one, else the name typed here.
 *
 * The design's "monthly reminder" option is left out: the site has no per-donor reminder.
 */
export default function WaqfDesigner({ donorName }: { donorName: string | null }) {
  const t = useTranslations("sitePages.waqf");
  const locale = useLocale();
  const router = useRouter();
  const { format } = useMinbarMoney();
  const errorId = useId();
  const nameInput = useRef<HTMLInputElement>(null);

  const [type, setType] = useState(3);
  const [share, setShare] = useState(1);
  const [who, setWho] = useState(1);
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  // Hijri date is formatted on the client only: server and browser ICU data can differ (hydration mismatch).
  const [hijri, setHijri] = useState("");
  useEffect(() => {
    try {
      setHijri(new Intl.DateTimeFormat(`${locale === "ar" ? "ar-SA" : locale}-u-ca-islamic`, { day: "numeric", month: "long", year: "numeric" }).format(new Date()));
    } catch {
      setHijri("");
    }
  }, [locale]);

  const purpose = WAQF_PURPOSES[type];
  const n = SHARES[share];
  const total = n * PRICE;
  const typed = name.trim();
  const whoLine = (value: string) => t(`whoLine_${WHO[who]}`, { name: value });
  const sharesLabel = (count: number) => t("shares", { count, n: String(count) });
  const invalid = error && !typed;

  const submit = () => {
    if (!typed) {
      setError(true);
      nameInput.current?.focus();
      return;
    }
    const endower = donorName?.trim() || typed;
    /* The server prices the row again from the unit price and mints the certificate
       after payment; the stored title is only the basket's fallback label. */
    addToCart({
      titleKey: "unitShare",
      title: t("cartTitle", { purpose: t(`typePlaque_${purpose}`), shares: sharesLabel(n) }),
      typeKey: "waqf",
      freqKey: "once",
      amount: total,
      currency: "USD",
      /* The certificate prints its own "endowed on behalf of:" label, so the row carries the
         line without the leading preposition (`behalf_*`); the plaque keeps the full line. */
      waqf: { unit: "share", count: n, donorName: endower, onBehalf: t(`behalf_${WHO[who]}`, { name: typed }), purpose },
    });
    router.push(miaPath("cart", locale));
  };

  return (
    <section id="build" className="site-container mt-20 scroll-mt-24 md:mt-[110px]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="font-bold text-pink">{t("buildKicker")}</span>
          <h2 className="mt-1.5 text-[clamp(36px,4.4vw,52px)] font-bold leading-[1.05]">
            {t("buildTitle1")}
            <br />
            {t("buildTitle2")}
          </h2>
        </div>
        <p className="max-w-[380px] leading-[1.8] text-ink-body">{t("buildLead")}</p>
      </div>
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-8">
          <div>
            <div className="mb-3.5 flex items-baseline gap-2.5">
              <b className="font-display text-3xl text-pink">{t("step1Num")}</b>
              <h3 className="text-[26px] font-bold">{t("step1Title")}</h3>
            </div>
            <div className="grid grid-cols-5 gap-2 md:gap-2.5">
              {WAQF_PURPOSES.map((key, i) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setType(i)}
                  aria-pressed={i === type}
                  className={cn("flex flex-col items-center gap-1.5 rounded-[20px] px-1 py-3 md:px-2 md:py-[18px]", i === type ? "bg-green text-white shadow-[0_10px_24px_rgba(0,116,90,.25)]" : "border border-ivory-line bg-white")}
                >
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={ICONS[key]} />
                  </svg>
                  <b className="font-display text-[16px] md:text-[19px]">{t(`type_${key}`)}</b>
                  <span className="hidden text-xs opacity-80 sm:block">{t(`typeSub_${key}`)}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-3.5 flex items-baseline gap-2.5">
              <b className="font-display text-3xl text-pink">{t("step2Num")}</b>
              <h3 className="text-[26px] font-bold">{t("step2Title")}</h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {SHARES.map((k, i) => (
                <button key={k} type="button" onClick={() => setShare(i)} aria-pressed={i === share} className={cn("h-[46px] rounded-full px-3 text-[15px] md:px-[18px]", i === share ? "bg-navy font-bold text-white" : "border border-field bg-white")}>
                  {sharesLabel(k)}
                </button>
              ))}
              <span className="ms-auto text-sm text-ink-mute">{t("unitPrice", { price: format(PRICE) })}</span>
            </div>
          </div>
          <div>
            <div className="mb-3.5 flex items-baseline gap-2.5">
              <b className="font-display text-3xl text-pink">{t("step3Num")}</b>
              <h3 className="text-[26px] font-bold">{t("step3Title")}</h3>
            </div>
            <div className="mb-2.5 flex flex-wrap gap-2">
              {WHO.map((key, i) => (
                <button key={key} type="button" onClick={() => setWho(i)} aria-pressed={i === who} className={cn("h-[42px] rounded-full px-4 text-sm", i === who ? "border-2 border-pink bg-pink-blush font-bold text-pink-deep" : "border border-ivory-line bg-white")}>
                  {t(`who_${key}`)}
                </button>
              ))}
            </div>
            <input
              ref={nameInput}
              required
              aria-label={t("nameLabel")}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? errorId : undefined}
              placeholder={t("namePlaceholder")}
              value={name}
              maxLength={80}
              onChange={(e) => setName(e.target.value)}
              className={cn("site-field h-14 text-[17px]", invalid && "border-danger")}
            />
            {invalid ? (
              <span id={errorId} role="alert" className="mt-2 block text-sm font-bold text-danger">
                {t("nameRequired")}
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:sticky lg:top-24">
          {/* The plaque. The design's one-off stone hexes map to the closest tokens (ivory, ivory-line, ink-mute, ink-body). */}
          <div className="rounded-[28px] bg-gradient-to-br from-ivory-line via-ivory via-45% to-ivory-rule p-4 shadow-[inset_0_1px_0_white,0_12px_30px_rgba(23,62,72,.08)]">
            <div className="flex flex-col items-center gap-2.5 rounded-[18px] border-[1.5px] border-ivory-line px-7 py-9 text-center">
              <span className="font-display text-xl text-ink-mute">{t("plaqueBasmala")}</span>
              <div className="h-[1.5px] w-[60px] bg-gold" />
              <span className="font-display text-[22px] text-ink-body">{t("plaqueShares", { count: n, n: String(n) })}</span>
              <b className="font-display text-[clamp(34px,4vw,44px)] leading-[1.1] text-green [text-shadow:0_1px_0_rgba(255,255,255,.8)]">{t(`typePlaque_${purpose}`)}</b>
              <span className="font-display text-[22px] text-ink-body">{t("plaqueWaqf")}</span>
              <span className="font-display text-[30px] [text-shadow:0_1px_0_rgba(255,255,255,.8)]">{whoLine(typed || t("namePlaque"))}</span>
              <div className="h-[1.5px] w-[60px] bg-gold" />
              <span className="font-display text-lg text-ink-mute">
                {t("plaqueAccept")}
                {hijri ? ` · ${hijri}` : ""}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl bg-white p-[22px] shadow-card">
            <div className="flex items-baseline justify-between">
              <span className="text-ink-mute">{t("total")}</span>
              <b className="font-display text-[44px] text-green">{format(total)}</b>
            </div>
            <button type="button" onClick={submit} className="h-[60px] rounded-full bg-green text-lg font-bold text-white hover:bg-green-dark">
              {t("submit", { amount: format(total) })}
            </button>
            <span className="text-center text-[13px] text-ink-mute">{t("plaqueNote")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
