"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const AREAS = ["العمل الميداني", "المكتب والإدارة", "التواصل الاجتماعي", "التعليم", "الخدمات اللوجستية", "أخرى"];
const KINDS = [["مشاركة فاعلة", "في الأنشطة والفعاليات"], ["ممثل للوقف", "في مدينتك أو بلدك"]];
const EDU = ["يقرأ ويكتب", "ابتدائي", "ثانوي", "جامعي", "ماجستير", "دكتوراه"];
const SOURCES = ["واتساب", "تيليجرام", "BiP", "X", "إنستغرام", "فيسبوك", "لينكدإن", "إعلان", "الأصدقاء والمعارف", "أخرى"];

export function VolunteerForm() {
  const [area, setArea] = useState(0);
  const [kind, setKind] = useState(0);
  const [wa, setWa] = useState(true);
  const [sent, setSent] = useState(false);
  const [fileErr, setFileErr] = useState("");

  if (sent)
    return (
      <div className="flex flex-col items-center gap-2.5 rounded-[28px] bg-white px-2.5 py-10 text-center">
        <b className="font-display text-[34px] text-green">وصل طلبك ✓</b>
        <span className="text-ink-body">سنتواصل معك على الرقم أو البريد الذي أرسلته.</span>
        <button type="button" onClick={() => setSent(false)} className="text-ink-mute">طلب جديد</button>
      </div>
    );

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-4 rounded-[28px] bg-white p-[clamp(18px,3vw,32px)] shadow-[0_16px_50px_rgba(23,62,72,.06)]">
      <span className="text-[15px] font-bold">مجال التطوع *</span>
      <div className="flex flex-wrap gap-2">
        {AREAS.map((l, i) => <button key={l} type="button" onClick={() => setArea(i)} className={cn("h-[42px] rounded-full px-4 text-sm", i === area ? "bg-blue font-bold text-white" : "border border-field bg-white")}>{l}</button>)}
      </div>
      <span className="text-[15px] font-bold">صفة التطوع *</span>
      <div className="grid grid-cols-2 gap-2.5">
        {KINDS.map((k, i) => (
          <button key={k[0]} type="button" onClick={() => setKind(i)} className={cn("flex flex-col items-start gap-0.5 rounded-2xl px-3.5 py-3 text-start", i === kind ? "border-2 border-blue bg-blue-soft text-blue" : "border border-ivory-line bg-white")}>
            <b className="font-display text-lg">{k[0]}</b><span className="text-xs opacity-85">{k[1]}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="label">الاسم الكامل *<input required name="name" autoComplete="name" className="field" /></label>
        <label className="label">الهاتف *<input required name="phone" type="tel" dir="ltr" placeholder="+90" className="field" /></label>
        <label className="label">البريد الإلكتروني *<input required name="email" type="email" dir="ltr" className="field" /></label>
        <label className="label">تاريخ الميلاد *<input required name="birth" type="date" className="field" /></label>
        <label className="label">المدينة *<input required name="city" className="field" /></label>
        <label className="label">المهنة *<input required name="job" className="field" /></label>
        <label className="label">المستوى التعليمي *<select required name="edu" defaultValue="" className="field"><option value="" disabled>اختر</option>{EDU.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="label">اللغات الأجنبية<input name="langs" className="field" /></label>
      </div>
      <label className="label">كيف عرفت الوقف؟ *<select required name="source" defaultValue="" className="field"><option value="" disabled>اختر</option>{SOURCES.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="label">صحيفة السوابق أو إثبات السكن (اختياري)
        <input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={(e) => { const f = e.target.files?.[0]; setFileErr(f && f.size > 1024 * 1024 ? "الملف أكبر من 1 ميغابايت" : ""); }} className="rounded-2xl border border-dashed border-field bg-ivory p-3 text-sm" />
        {fileErr && <span className="text-pink-deep">{fileErr}</span>}
      </label>
      <label className="flex items-center gap-2.5 text-[15px]"><input type="checkbox" checked={wa} onChange={() => setWa(!wa)} className="h-5 w-5 accent-green" />أضفني إلى مجموعات واتساب للمتطوعين</label>
      <label className="label">ملاحظات<textarea rows={3} name="notes" className="rounded-2xl border border-field p-3.5 outline-none focus:border-green" /></label>
      <button disabled={!!fileErr} className="h-14 rounded-full bg-blue text-[17px] font-bold text-white disabled:opacity-50">قدّم طلب التطوع · {AREAS[area]}</button>
    </form>
  );
}
