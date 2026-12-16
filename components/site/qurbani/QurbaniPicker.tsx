"use client";

import { localeDirection } from "@/lib/locales";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { addToCart } from "@/lib/minbar/cart";
import { miaPath } from "@/lib/minbar/routes";
import { QURBANI_KINDS, QURBANI_NAME_MAX } from "@/lib/minbar/qurbani";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { sharePriceFor, useProjectPricing } from "@/hooks/useProjectPricing";
import { useDonationAmount } from "@/hooks/useDonationAmount";
import { cn } from "@/lib/utils";
import type { QurbaniAnimal } from "./options";

const NO_AMOUNTS: readonly number[] = [];

/** One slice of the names pie (design `slice`). */
function slice(i: number, n: number) {
  if (n === 1) return "M120 8 A112 112 0 1 1 119.9 8 Z";
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2, R = 112, c = 120;
  return `M120 120 L${c + R * Math.cos(a0)} ${c + R * Math.sin(a0)} A112 112 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${c + R * Math.cos(a1)} ${c + R * Math.sin(a1)} Z`;
}

/**
 * The qurbani picker (design `#pick`): intention, animal, country and the names read at
 * the slaughter, one per share. The animal and the country select one shares campaign of
 * the category bound to the page; the cart row is that campaign × the number of names,
 * priced in the visitor's currency like the campaign cards (`useProjectPricing`).
 * Names start empty (the design's example names are not pre-filled).
 */
export default function QurbaniPicker({ animals, org }: { animals: QurbaniAnimal[]; org: string }) {
  const t = useTranslations("sitePages.qurbani");
  const locale = useLocale();
  const router = useRouter();
  const { code, rate, format, formatLocal } = useMinbarMoney();
  const { fromChip, labelOf } = useDonationAmount();
  const [k, setK] = useState(0);
  const [an, setAn] = useState(0);
  const [ld, setLd] = useState(0);
  const [names, setNames] = useState<string[]>([]);
  const [draft, setDraft] = useState("");

  const animal = animals[an] ?? animals[0];
  const campaign = animal.campaigns[ld] ?? animal.campaigns[0];
  const { project, max } = campaign;
  const { sharePrice } = useProjectPricing(project, NO_AMOUNTS);
  const kind = t(`kind_${QURBANI_KINDS[k]}`);
  const filled = Math.max(1, names.length);
  const unitPrice = sharePrice?.label ?? format(project.shares?.priceUSD ?? 0);
  const totalLabel = labelOf(fromChip(sharePrice, filled));
  const separator = localeDirection(locale) === "rtl" ? "، " : ", ";

  const addName = () => {
    const name = draft.trim().slice(0, QURBANI_NAME_MAX);
    if (name && names.length < max) {
      setNames([...names, name]);
      setDraft("");
    }
  };

  /* Switching keeps the country when the new animal is offered there, and drops the
     names the new campaign cannot carry. */
  const pickAnimal = (i: number) => {
    const next = animals[i];
    const same = next.campaigns.findIndex((c) => c.country === campaign.country);
    const nextLd = same >= 0 ? same : 0;
    setAn(i);
    setLd(nextLd);
    setNames(names.slice(0, next.campaigns[nextLd].max));
  };
  const pickCountry = (i: number) => {
    setLd(i);
    setNames(names.slice(0, animal.campaigns[i].max));
  };

  const submit = () => {
    if (!names.length) return;
    const given = fromChip(sharePrice, names.length);
    addToCart({
      projectId: project.slug,
      title: project.title,
      typeKey: "project",
      freqKey: "once",
      amount: given.usd,
      currency: "USD",
      ...(given.local ? { local: given.local } : {}),
      shareCount: names.length,
      qurbani: { kind: QURBANI_KINDS[k], names },
    });
    router.push(miaPath("cart", locale));
  };

  const chip = (active: boolean, on: string) =>
    cn("h-[42px] rounded-full px-[18px] text-[15px]", active ? `${on} font-bold text-white` : "border border-ivory-line bg-white");

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col gap-6">
        <div>
          <b className="font-display text-[22px]">{t("kindHeading")}</b>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {QURBANI_KINDS.map((key, i) => (
              <button key={key} type="button" onClick={() => setK(i)} className={chip(i === k, "bg-navy")}>
                {t(`kind_${key}`)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <b className="font-display text-[22px]">{t("animalHeading")}</b>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            {animals.map((a, i) => {
              const shown = i === an ? campaign : a.campaigns[0];
              const price = sharePriceFor(shown.project.shares, code, rate, format, formatLocal);
              return (
                <button
                  key={a.label}
                  type="button"
                  onClick={() => pickAnimal(i)}
                  className={cn("flex flex-col items-start gap-0.5 rounded-[20px] px-[18px] py-4 text-start", i === an ? "border-2 border-gold bg-gold-cream text-gold-ink" : "border border-ivory-line bg-white")}
                >
                  <b className="font-display text-2xl">{a.label}</b>
                  <span className="text-[13px]">
                    {shown.max === 1 ? t("animalWhole") : t("animalUpTo", { count: shown.max })} ·{" "}
                    <span dir="ltr" className="[unicode-bidi:isolate]">{price?.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <b className="font-display text-[22px]">{t("countryHeading")}</b>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {animal.campaigns.map((c, i) => (
              <button key={c.project.id} type="button" onClick={() => pickCountry(i)} className={chip(c === campaign, "bg-green")}>
                {c.country}
              </button>
            ))}
          </div>
        </div>
        <div>
          <b className="font-display text-[22px]">{max === 1 ? t("namesHeadingOne") : t("namesHeading", { count: names.length, max })}</b>
          <div className="mt-2.5 flex gap-2">
            <input
              aria-label={t("namePlaceholder")}
              value={draft}
              maxLength={QURBANI_NAME_MAX}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addName();
                }
              }}
              placeholder={t("namePlaceholder")}
              className="site-field min-w-0 flex-1"
            />
            <button type="button" onClick={addName} disabled={names.length >= max} className="h-[52px] rounded-2xl bg-navy px-5 font-bold text-white disabled:opacity-40">
              {t("addName")}
            </button>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {names.map((name, i) => (
              <span key={name + i} className="flex items-center gap-1.5 rounded-full bg-gold-cream py-1.5 pe-1.5 ps-3.5 text-gold-ink">
                {name}
                <button
                  type="button"
                  aria-label={t("removeName")}
                  onClick={() => setNames(names.filter((_, j) => j !== i))}
                  className="grid h-6 w-6 place-items-center rounded-full bg-white text-xs"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-[30px] bg-white p-6 shadow-[0_16px_50px_rgba(23,62,72,.08)] md:p-7 lg:sticky lg:top-24">
        <div className="flex items-center justify-between">
          <b className="font-display text-[26px]">{t("summaryTitle")}</b>
          <span className="rounded-full bg-gold-cream px-3 py-1 text-[13px] font-bold text-gold-ink">{kind}</span>
        </div>
        <div className="flex justify-center">
          <div className="relative h-[240px] w-[240px]">
            <svg viewBox="0 0 240 240" className="h-full w-full" role="img" aria-label={t("pieAria", { count: names.length, max })}>
              {Array.from({ length: max }, (_, i) => (
                <path key={i} d={slice(i, max)} className={cn("stroke-white", i < names.length ? "fill-gold" : "fill-ivory-rule")} strokeWidth="3" />
              ))}
              <circle cx="120" cy="120" r="64" className="fill-white" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <b className="font-display text-[44px] leading-none">{names.length}</b>
              <span className="text-[13px] text-ink-mute">{t("pieOf", { max })}</span>
            </div>
          </div>
        </div>
        <p className="text-[15px] leading-[1.8] text-ink-body">
          {t.rich("wakala", {
            org,
            animal: animal.label,
            kind,
            country: campaign.country,
            names: names.length ? names.join(separator) : "—",
            b: (chunks) => <b className="text-ink">{chunks}</b>,
          })}
        </p>
        <div className="flex items-baseline justify-between gap-3">
          <span>{max === 1 ? animal.label : t("sharesLabel")}</span>
          <b dir="ltr" className="font-display text-[30px] [unicode-bidi:isolate]">
            {unitPrice} × {filled} = {totalLabel}
          </b>
        </div>
        <button type="button" disabled={names.length === 0} onClick={submit} className="h-[58px] rounded-full bg-gold-ink text-lg font-bold text-white disabled:opacity-50">
          {t("submit")}
        </button>
        <span className="text-center text-[13px] text-ink-mute">{t("afterNote")}</span>
      </div>
    </div>
  );
}
