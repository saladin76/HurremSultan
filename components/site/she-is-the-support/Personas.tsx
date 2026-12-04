"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { addToCart } from "@/lib/minbar/cart";
import { miaPath } from "@/lib/minbar/routes";
import { decimalAmount, digitsOnly } from "@/lib/minbar/numeric-input";
import type { MinbarProject } from "@/lib/minbar/projects";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { useProjectPricing } from "@/hooks/useProjectPricing";
import { useDonationAmount } from "@/hooks/useDonationAmount";
import { useShareWording } from "@/hooks/useShareWording";
import ProjectImage from "@/components/minbar/projects/ProjectImage";
import { cn } from "@/lib/utils";
import { forwardArrow } from "../SitePage";

/** One persona: a campaign of the page's category, with its label and short line from the category's cards. */
export interface Persona {
  project: MinbarProject;
  label: string;
  short: string;
}

const COVER = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } as const;

/**
 * "Who will you support today?" (design `hisanad.tsx`, `#who`): the persona picker and the
 * chosen campaign's donation panel. Prices follow `ProjectDonateCard`: the campaign's own
 * quick amounts in the visitor's currency, or share counts for a shares campaign.
 */
export default function Personas({ personas }: { personas: Persona[] }) {
  const t = useTranslations("sitePages.sheIsTheSupport.who");
  const [ti, setTi] = useState(0);
  const current = personas[Math.min(ti, personas.length - 1)];

  return (
    <>
      <div className="mb-5 grid grid-cols-4 gap-2 md:gap-4">
        {personas.map((p, i) => (
          <button
            key={p.project.id}
            type="button"
            aria-pressed={i === ti}
            onClick={() => setTi(i)}
            className={cn(
              "flex flex-col items-center gap-0.5 rounded-3xl px-1 py-3 md:px-2.5 md:py-[22px]",
              i === ti ? "border-2 border-pink bg-pink-blush shadow-[0_12px_30px_rgba(199,100,166,.22)]" : "border border-ivory-line bg-white"
            )}
          >
            <span className={cn("relative mb-1.5 block h-16 w-16 overflow-hidden rounded-full border-4 md:h-[110px] md:w-[110px]", i === ti ? "border-pink" : "border-white")}>
              <ProjectImage sources={[p.project.image, ...(p.project.coverFallbacks ?? [])]} alt="" width={220} style={COVER} />
            </span>
            <span className="font-display text-sm text-pink-deep md:text-lg">{t("she")}</span>
            <b className="text-center font-display text-lg leading-none md:-mt-1.5 md:text-3xl">{p.label}</b>
            {p.short && <span className="hidden w-full truncate text-center text-[13px] text-ink-mute sm:block">{p.short}</span>}
          </button>
        ))}
      </div>
      {/* Keyed by campaign so the amount picked for one persona never carries over to another. */}
      <PersonaPanel key={current.project.id} persona={current} />
    </>
  );
}

function PersonaPanel({ persona }: { persona: Persona }) {
  const { project, label } = persona;
  const t = useTranslations("sitePages.sheIsTheSupport.who");
  const locale = useLocale();
  const router = useRouter();
  const { format, formatNumber, code } = useMinbarMoney();
  const { fromLocal, fromChip, labelOf, tooSmall, minLabel } = useDonationAmount();
  const shares = project.shares;
  const { countLabel } = useShareWording(shares);
  const { chips, sharePrice } = useProjectPricing(project, project.cardAmounts);

  /* The design offers three or four rows: the campaign's quick amounts (or share counts). */
  const counts = shares ? (shares.counts.length ? shares.counts : shares.cardCounts).slice(0, 4) : [];
  const rows = shares
    ? counts.map((count) => {
        const given = fromChip(sharePrice, count);
        return { key: `s${count}`, big: countLabel(count, formatNumber(count)), small: labelOf(given), given, count };
      })
    : chips.slice(0, 4).map((chip, i) => ({ key: `a${i}`, big: chip.label, small: "", given: fromChip(chip), count: 0 }));

  const [picked, setPicked] = useState(rows.length > 1 ? 1 : 0);
  const [other, setOther] = useState("");
  const [hint, setHint] = useState<"pick" | "min" | null>(null);

  const row = rows[Math.min(picked, rows.length - 1)];
  const otherValue = Number(other);
  const shareCount = shares ? (other ? (Number.isInteger(otherValue) && otherValue > 0 ? otherValue : 0) : row?.count ?? 0) : 0;
  const given = shares ? fromChip(sharePrice, shareCount) : other ? fromLocal(otherValue) : row?.given ?? { usd: 0 };
  const amount = given.usd;
  const amountLabel = labelOf(given);

  const hasGoal = project.goal != null && project.goal > 0;
  const pct = hasGoal ? Math.min(100, Math.round((project.raised / (project.goal as number)) * 100)) : 0;

  const donate = () => {
    if (!(amount > 0)) {
      setHint("pick");
      return;
    }
    if (tooSmall(amount, given.local, { shares: Boolean(shares) })) {
      setHint("min");
      return;
    }
    addToCart({
      projectId: project.slug,
      title: project.title,
      typeKey: "project",
      freqKey: "once",
      amount,
      currency: "USD",
      ...(given.local ? { local: given.local } : {}),
      ...(shareCount ? { shareCount } : {}),
    });
    router.push(miaPath("cart", locale));
  };

  return (
    <div className="grid grid-cols-1 gap-8 rounded-[32px] bg-white p-6 md:p-9 lg:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col gap-3.5">
        <span className="font-bold text-pink">{t("personaKicker", { who: label })}</span>
        <h3 className="text-[clamp(30px,3.4vw,40px)] font-bold leading-[1.1]">{project.title}</h3>
        {project.text && <p className="line-clamp-6 text-[17px] leading-[1.85] text-ink-body">{project.text}</p>}
        {project.regionLabel && (
          <div className="flex flex-col gap-2 text-[15px]">
            <span className="flex gap-2.5">
              <b className="text-pink">●</b>
              {project.regionLabel}
            </span>
          </div>
        )}
        {hasGoal && (
          <div className="flex flex-col gap-2 rounded-[18px] bg-ivory px-[18px] py-4">
            <div className="flex justify-between text-[15px]">
              <span>
                {t.rich("progress", {
                  raised: format(project.raised),
                  goal: format(project.goal as number),
                  b: (chunks) => <b className="font-display text-2xl">{chunks}</b>,
                })}
              </span>
              <b className="text-pink-deep">{pct}%</b>
            </div>
            <div className="h-[9px] rounded-full bg-pink-blush">
              <div className="h-full rounded-full bg-pink" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-xs text-ink-mute">{t("goalNote")}</span>
          </div>
        )}
        <Link href={miaPath("projectDetail", locale, project.slug)} className="self-start text-sm font-bold text-green">
          {t("fullPage")} {forwardArrow(locale)}
        </Link>
      </div>

      <div className="flex flex-col gap-3 rounded-3xl bg-pink-blush/50 p-5 md:p-6">
        <b className="font-display text-2xl">{t("whatGives")}</b>
        {rows.map((r, i) => (
          <button
            key={r.key}
            type="button"
            aria-pressed={i === picked && !other}
            onClick={() => {
              setPicked(i);
              setOther("");
              setHint(null);
            }}
            className={cn(
              "flex items-center gap-3.5 rounded-2xl px-3.5 py-3 text-start",
              i === picked && !other ? "border-2 border-pink bg-white" : "border border-pink-line bg-white/60"
            )}
          >
            <b dir={shares ? undefined : "ltr"} className="min-w-[84px] font-display text-[26px]">
              {r.big}
            </b>
            <span dir={shares ? "ltr" : undefined} className="text-sm leading-normal">
              {r.small}
            </span>
          </button>
        ))}
        <input
          inputMode={shares ? "numeric" : "decimal"}
          aria-label={t("otherAmountLabel")}
          placeholder={shares ? t("otherCount") : t("otherAmount", { currency: code })}
          value={other}
          onChange={(e) => {
            setOther(shares ? digitsOnly(e.target.value).replace(/^0+/, "").slice(0, 6) : decimalAmount(e.target.value));
            setHint(null);
          }}
          className="h-[52px] rounded-[14px] border border-pink-line bg-white px-3.5"
        />
        {hint && (
          <span role="alert" className="text-sm font-bold text-danger">
            {hint === "min" ? t("minAmount", { amount: minLabel }) : t("pickAmount")}
          </span>
        )}
        <button type="button" onClick={donate} className="h-[58px] rounded-full bg-pink text-lg font-bold text-white hover:bg-pink-deep">
          {amount > 0 ? t("donate", { amount: isolate(amountLabel) }) : t("donateNoAmount")}
        </button>
      </div>
    </div>
  );
}

/** Wraps a figure in a left-to-right isolate (U+2066 … U+2069) so "100 $" keeps its order inside RTL text. */
function isolate(text: string): string {
  return `${String.fromCharCode(0x2066)}${text}${String.fromCharCode(0x2069)}`;
}
