"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const TOPICS = ["سؤال عن تبرع", "إيصال", "الزكاة", "التطوع", "شراكة", "أخرى"];

export function ContactForm() {
  const [t, setT] = useState(0);
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="flex flex-col items-center gap-2.5 rounded-[28px] bg-white px-2.5 py-12 text-center">
        <b className="font-display text-[34px] text-green">وصلت رسالتك ✓</b>
        <span className="text-ink-body">نردّ عليك في أقرب وقت خلال أيام العمل.</span>
        <button type="button" onClick={() => setSent(false)} className="text-ink-mute">رسالة أخرى</button>
      </div>
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-4 rounded-[28px] bg-white p-[clamp(18px,3vw,32px)]">
      <b className="font-display text-[28px]">أرسل رسالة</b>
      <span className="text-sm">بخصوص</span>
      <div className="flex flex-wrap gap-2">{TOPICS.map((l, i) => <button key={l} type="button" onClick={() => setT(i)} className={cn("h-10 rounded-full px-3.5 text-sm", i === t ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white")}>{l}</button>)}</div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="label">الاسم<input required name="name" autoComplete="name" className="field" /></label>
        <label className="label">البريد أو الهاتف<input required name="contact" className="field" /></label>
      </div>
      {t < 2 && <label className="label">رقم التبرع أو الإيصال<input name="ref" placeholder="HSV-…" dir="ltr" className="field" /></label>}
      <label className="label">رسالتك<textarea required rows={5} name="message" className="rounded-2xl border border-field p-3.5 outline-none focus:border-green" /></label>
      <button className="h-14 rounded-full bg-green text-[17px] font-bold text-white hover:bg-green-dark">أرسل</button>
    </form>
  );
}
