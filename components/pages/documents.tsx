"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useLastDonation, type CartItem } from "@/lib/store/cart";
import { LOGO, MARK, NISA } from "@/lib/data/images";
import { ORG } from "@/lib/data/site";
import { PrintIcon } from "@/components/site/icons";

const DEMO: CartItem[] = [
  { id: "1", slug: "zakat", title: "زكاتك موزّعة: فلسطين 40%، السودان 20%، اليمن 20%، #هي_السند 10%، سوريا 10%", img: "", amount: 300, kind: "زكاة" },
  { id: "2", slug: "waqf-bowl", title: "سهمان في مائدة إطعام · عن روح الوالدة", img: "", amount: 100, kind: "وقف" },
  { id: "3", slug: "solar-well-6", title: "البئر السادسة بالطاقة الشمسية", img: "", amount: 100, kind: "صدقة" },
  { id: "4", slug: "operations", title: "دعم تشغيل الوقف (اختياري)", img: "", amount: 10, kind: "تشغيل" },
];
const KIND_COLOR = (k?: string) => (k?.includes("زكاة") ? "#C764A6" : k === "وقف" ? "#8a6d12" : k === "تشغيل" ? "#5d7378" : "#00745A");
const money = (n: number) => `\u2066${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}$\u2069`;
const greg = (d: Date) => d.toLocaleDateString("en-GB").replace(/\//g, ".");
const hijri = (d: Date) => new Intl.DateTimeFormat("ar-SA-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(d);

function useDoc(ref: string) {
  const last = useLastDonation((s) => s.last);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  return useMemo(() => {
    const real = mounted && last && last.ref === ref;
    const date = real ? new Date(last!.date) : new Date();
    return { real, name: real ? last!.name : "مريم أحمد", items: real ? last!.items : DEMO, method: real ? last!.method : "بطاقة", date };
  }, [mounted, last, ref]);
}

function Toolbar({ label }: { label: string }) {
  return (
    <div className="no-print container flex flex-wrap items-center justify-between gap-3 py-5">
      <span className="text-sm text-ink-mute">{label}</span>
      <button type="button" onClick={() => window.print()} className="flex items-center gap-2 rounded-full bg-green px-5 py-3 font-bold text-white"><PrintIcon />طباعة / حفظ PDF</button>
    </div>
  );
}

function Qr({ value, size = 92 }: { value: string; size?: number }) {
  // Deterministic visual placeholder for the verification QR (real code is issued by the backend).
  const cells = 21;
  const bits = Array.from({ length: cells * cells }, (_, i) => (value.charCodeAt(i % value.length) * (i + 7)) % 3 === 0);
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= cells - 7 && y < 7) || (x < 7 && y >= cells - 7);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${cells} ${cells}`} role="img" aria-label="رمز التحقق">
      <rect width={cells} height={cells} fill="#fff" />
      {bits.map((b, i) => { const x = i % cells, y = Math.floor(i / cells); return !finder(x, y) && b ? <rect key={i} x={x} y={y} width="1" height="1" fill="#173E48" /> : null; })}
      {[[0, 0], [cells - 7, 0], [0, cells - 7]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="7" height="7" fill="#173E48" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" fill="#173E48" /></g>)}
    </svg>
  );
}

export function Receipt({ refId }: { refId: string }) {
  const d = useDoc(refId);
  const total = d.items.reduce((s, i) => s + i.amount * (i.qty ?? 1), 0);
  return (
    <>
      <Toolbar label={d.real ? "إيصال تبرعك الأخير" : "نموذج إيصال (بيانات توضيحية)"} />
      <div className="overflow-x-auto pb-10 print:overflow-visible print:pb-0">
        <div className="relative mx-auto flex min-h-[1123px] w-[794px] flex-col gap-7 overflow-hidden bg-white p-14 shadow-lift print:shadow-none">
          <svg aria-hidden viewBox="0 0 794 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[160px] w-full"><path d="M0 150 C 200 60, 420 200, 794 90" fill="none" stroke="#C764A6" strokeOpacity=".25" strokeWidth="2.5" /><path d="M0 180 C 260 100, 520 210, 794 120" fill="none" stroke="#009879" strokeOpacity=".22" strokeWidth="2.5" /></svg>
          <div className="flex items-center justify-between border-b-2 border-green pb-6">
            <div className="flex items-center gap-2.5"><Image src={LOGO} alt="وقف خُرّم سلطان" width={140} height={74} className="h-[74px] w-auto" /><Image src={NISA} alt="نساء الإحسان" width={74} height={74} className="h-[74px] w-auto" /></div>
            <div dir="ltr" className="text-left text-xs leading-[1.7] text-ink-mute">Hürrem Sultan Yardımlaşma<br />ve Dayanışma Vakfı<br />MSN 7071</div>
          </div>
          <div className="flex items-end justify-between">
            <h1 className="text-[46px] font-bold leading-none">إيصال تبرع</h1>
            <div className="text-left text-[13px] leading-[1.8]"><b>رقم الإيصال:</b> <span dir="ltr">{refId}</span><br /><b>التاريخ:</b> {greg(d.date)} · {hijri(d.date)}</div>
          </div>
          <div className="grid grid-cols-2 gap-3.5 text-[13px]">
            <div className="rounded-[14px] bg-ivory p-3.5"><span className="text-ink-mute">المتبرع</span><b className="block text-[17px]">{d.name}</b></div>
            <div className="rounded-[14px] bg-ivory p-3.5"><span className="text-ink-mute">طريقة الدفع</span><b className="block text-[17px]">{d.method}</b><span className="text-ink-mute">3D Secure</span></div>
          </div>
          <div>
            <div className="grid grid-cols-[1fr_110px_110px] border-b-2 border-navy pb-2.5 text-[13px] font-bold text-ink-mute"><span>البند</span><span>النوع</span><span className="text-left">المبلغ</span></div>
            {d.items.map((i) => (
              <div key={i.id} className="grid grid-cols-[1fr_110px_110px] border-b border-ivory-rule py-3.5 text-sm">
                <span>{i.title}{(i.qty ?? 1) > 1 ? ` ×${i.qty}` : ""}{i.giftTo ? ` · ${i.giftTo}` : ""}</span>
                <span className="font-bold" style={{ color: KIND_COLOR(i.kind) }}>{i.kind ?? "صدقة"}</span>
                <b className="text-left">{money(i.amount * (i.qty ?? 1))}</b>
              </div>
            ))}
            <div className="flex items-baseline justify-between pt-4"><span>المجموع</span><b className="font-display text-[40px] text-green">{money(total)}</b></div>
          </div>
          <div className="rounded-2xl bg-pink-blush p-4 text-[13px] leading-[1.8] text-pink-ink">مبلغ الزكاة مسجّل باسم الزكاة ومنفصل عن الصدقات، ويُصرف في مصارفها الشرعية في البلاد المختارة. ويبقى كل تبرع في المشروع الذي اختاره المتبرع دون تحويله لصندوق آخر.</div>
          <div className="relative mt-auto flex items-end justify-between gap-6">
            <div className="text-xs leading-[1.8] text-ink-mute">يعمل الوقف وفق قوانين الجمهورية التركية وتحت إشراف المديرية العامة للأوقاف<br />رقم السجل المركزي 7071 · الجريدة الرسمية 16.10.2022 العدد 31985<br /><span dir="ltr">{ORG.address} · {ORG.phone} · {ORG.email}</span></div>
            <div className="flex flex-col items-center gap-1"><Qr value={refId} /><span className="text-[10px] text-ink-mute">للتحقق</span></div>
          </div>
        </div>
      </div>
    </>
  );
}

export function Certificate({ refId }: { refId: string }) {
  const d = useDoc(refId);
  const main = d.items.find((i) => i.kind === "وقف") ?? d.items.find((i) => i.kind !== "تشغيل") ?? d.items[0];
  const [showAmount, setShowAmount] = useState(true);
  const kind = main.kind === "وقف" ? "وقف" : main.kind?.includes("زكاة") ? "زكاة" : main.kind === "#هي_السند" ? "#هي_السند" : "صدقة جارية";
  return (
    <>
      <div className="no-print container flex flex-wrap items-center justify-between gap-3 py-5">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showAmount} onChange={() => setShowAmount(!showAmount)} className="h-4 w-4 accent-green" />أظهر المبلغ على الشهادة</label>
        <button type="button" onClick={() => window.print()} className="flex items-center gap-2 rounded-full bg-green px-5 py-3 font-bold text-white"><PrintIcon />طباعة / حفظ PDF</button>
      </div>
      <div className="overflow-x-auto pb-10 print:overflow-visible print:pb-0">
        <div className="mx-auto h-[794px] w-[1123px] bg-white p-7 shadow-lift print:shadow-none">
          <div className="relative flex h-full flex-col items-center gap-3.5 overflow-hidden rounded-[22px] border-2 border-gold-soft bg-[radial-gradient(circle_at_50%_0%,#FBF7EA,#fff_60%)] px-16 py-12 text-center">
            <svg aria-hidden viewBox="0 0 1060 740" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M0 640 C 260 540, 620 740, 1060 590" fill="none" stroke="#C764A6" strokeOpacity=".28" strokeWidth="2.5" /><path d="M0 680 C 320 590, 700 760, 1060 630" fill="none" stroke="#009879" strokeOpacity=".24" strokeWidth="2.5" /><rect x="14" y="14" width="1032" height="712" rx="16" fill="none" stroke="#E3D3A0" strokeWidth="1" /></svg>
            <div className="relative flex items-center gap-3.5"><Image src={MARK} alt="" width={70} height={70} className="h-[70px] w-auto" /><span className="h-14 w-px bg-ivory-line" /><Image src={NISA} alt="" width={70} height={70} className="h-[70px] w-auto" /></div>
            <span className="relative font-display text-[22px] text-pink">{kind}</span>
            <h1 className="relative text-[64px] font-bold leading-none">شهادة تبرّع</h1>
            <span className="relative text-lg text-ink-mute">يشهد وقف خُرّم سلطان بأن</span>
            <b className="relative font-display text-[56px] leading-[1.1] text-green">{d.name}</b>
            <p className="relative max-w-[760px] text-xl leading-[1.8]">قد أسهم في <b>{main.title}</b>{showAmount ? ` بمبلغ \u2066${main.amount * (main.qty ?? 1)}$\u2069` : ""}، جعله الله في ميزان حسناته، وبارك له في ماله وأهله.</p>
            <div className="relative mt-auto flex w-full items-end justify-between gap-12">
              <div className="text-right text-[13px] leading-[1.8] text-ink-mute">رقم الشهادة: <span dir="ltr">{refId.replace("HSV-", "HSV-C-")}</span><br />التاريخ: {greg(d.date)} · {hijri(d.date)}</div>
              <div className="flex flex-col items-center gap-1"><span className="font-display text-[26px]">وقف خُرّم سلطان</span><span className="h-px w-[180px] bg-navy" /><span className="text-[13px] text-ink-mute">إدارة الوقف</span></div>
              <Qr value={refId} size={84} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
