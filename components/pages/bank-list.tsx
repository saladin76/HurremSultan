"use client";

import { useState } from "react";
import { BANKS } from "@/lib/data/site";
import { cn } from "@/lib/utils";

const CUR = ["الكل", "TL", "USD", "EUR"] as const;
const LABEL: Record<string, string> = { "الكل": "الكل", TL: "الليرة التركية", USD: "الدولار", EUR: "اليورو" };
const COL: Record<string, string> = { TL: "bg-[#FBEDEA] text-[#a3402b]", USD: "bg-green-mint text-green", EUR: "bg-blue-soft text-blue" };

export function BankList() {
  const [cur, setCur] = useState(0);
  const [copied, setCopied] = useState("");
  const accounts = BANKS.flatMap((b) => b.accounts.map((a) => ({ ...a, swift: b.swift ?? "—" }))).filter((a) => cur === 0 || a.currency === CUR[cur]);
  return (
    <>
      <div className="mt-7 flex flex-wrap gap-2">
        {CUR.map((c, i) => <button key={c} type="button" onClick={() => setCur(i)} className={cn("h-11 rounded-full px-5 text-[15px]", i === cur ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white")}>{LABEL[c]}</button>)}
      </div>
      <div className="mt-5 flex flex-col gap-3">
        {accounts.map((a) => (
          <div key={a.iban} className="flex flex-wrap items-center gap-4 rounded-3xl bg-white p-[clamp(14px,2vw,22px)]">
            <span className={cn("grid h-16 w-16 place-items-center rounded-[18px] font-display text-lg font-extrabold", COL[a.currency])}>{a.currency}</span>
            <span className="flex min-w-0 flex-[1_1_240px] flex-col gap-1">
              <b className="font-display text-[22px]">{a.bank}</b>
              <span dir="ltr" className="self-start font-mono text-[clamp(14px,1.6vw,18px)] tracking-wide">{a.iban}</span>
              <span className="text-[13px] text-ink-mute">SWIFT: {a.swift}</span>
            </span>
            <button type="button" onClick={() => { navigator.clipboard?.writeText(a.iban.replace(/ /g, "")); setCopied(a.iban); }} className={cn("h-12 rounded-full px-[22px] text-[15px] font-bold", copied === a.iban ? "bg-green text-white" : "border-[1.5px] border-green bg-white text-green")}>
              {copied === a.iban ? "✓ نُسخ" : "نسخ IBAN"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
