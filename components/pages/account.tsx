"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Link, useRouter } from "@/i18n/navigation";
import { useCart, useLastDonation } from "@/lib/store/cart";
import { IMG } from "@/lib/data/images";
import { cn, formatMoney } from "@/lib/utils";

const TABS = ["نظرة عامة", "إيصالاتي", "أوقافي", "تذكيراتي", "زكاتي", "دوائري وصفحاتي", "الإعدادات"];
const TAB_KEYS = ["overview", "receipts", "waqf", "reminders", "zakat", "fundraise", "settings"];
const KC: Record<string, string> = { "زكاة": "#C764A6", "وقف": "#C9A227", "صدقة": "#00745A", "كفالة": "#215292" };
const RECEIPTS = [["زكاتك موزّعة", "زكاة", 300, "12.03.2026", "HSV-482913"], ["سهمان في مائدة إطعام", "وقف", 100, "12.03.2026", "HSV-482913"], ["البئر السادسة", "صدقة", 100, "12.03.2026", "HSV-482913"], ["كفالة أيتام غزة", "كفالة", 50, "01.11.2026", "HSV-517204"], ["كفالة أيتام غزة", "كفالة", 50, "01.10.2026", "HSV-503388"], ["سقيا الماء · وقف", "وقف", 50, "01.11.2026", "HSV-517205"]] as const;
const TRACK = [["البئر السادسة بالطاقة الشمسية", IMG.water, 40, "قيد الجمع"], ["مائدة الوقف · عن روح الوالدة", IMG.food, 100, "يعمل"], ["امرأة.. مستقبل · سند الأسرة", IMG.women, 70, "قيد التنفيذ"]] as const;
/** Reminders only — the bank offers no automatic monthly charge, so nothing is ever debited from here. */
const SUBS = [["كفالة أيتام غزة", 50, "01.12.2026", "كل شهر"], ["سقيا الماء · وقف", 50, "05.12.2026", "كل جمعة"]] as const;
const card = "rounded-3xl bg-white p-[clamp(16px,2.4vw,24px)]";

export function AccountPage() {
  const sp = useSearchParams();
  const router = useRouter();
  const add = useCart((s) => s.add);
  const last = useLastDonation((s) => s.last);
  const [tab, setTab] = useState(Math.max(0, TAB_KEYS.indexOf(sp.get("tab") ?? "overview")));
  const [rf, setRf] = useState(0);
  const [paused, setPaused] = useState<Record<number, boolean>>({});
  const [remind, setRemind] = useState(true);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const RF = ["الكل", "زكاة", "وقف", "صدقة"];
  const receipts = [
    ...(mounted && last ? last.items.map((i) => [i.title, i.kind?.includes("زكاة") ? "زكاة" : i.kind === "وقف" ? "وقف" : i.kind === "كفالة" ? "كفالة" : "صدقة", i.amount * (i.qty ?? 1), new Date(last.date).toLocaleDateString("en-GB").replace(/\//g, "."), last.ref] as const) : []),
    ...RECEIPTS,
  ].filter((r) => rf === 0 || r[1] === RF[rf]);

  return (
    <>
      <section className="container pt-7 md:pt-12">
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-pink font-display text-[28px] font-extrabold text-white">م</span>
          <div className="flex-[1_1_220px]"><span className="text-sm text-ink-mute">أهلًا بك</span><h1 className="text-[clamp(30px,3.8vw,46px)] font-bold leading-[1.1]">{mounted && last?.name && last.name !== "متبرع كريم" ? last.name : "مريم أحمد"}</h1></div>
          <span className="rounded-full bg-gold-cream px-3.5 py-1.5 text-[13px] font-bold text-gold-ink">بيانات توضيحية</span>
        </div>
        <div role="tablist" className="mt-[22px] flex gap-1.5 overflow-x-auto pb-1">
          {TABS.map((l, i) => <button key={l} role="tab" aria-selected={i === tab} type="button" onClick={() => { setTab(i); router.replace(`/account?tab=${TAB_KEYS[i]}`, { scroll: false }); }} className={cn("h-11 shrink-0 whitespace-nowrap rounded-full px-[18px] text-[15px]", i === tab ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white")}>{l}</button>)}
        </div>
      </section>

      <section className="container mt-5">
        {tab === 0 && (
          <>
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[1.6fr_1fr_1fr]">
              <div className="flex flex-col gap-1.5 rounded-[28px] bg-navy p-7 text-white"><span className="text-sm text-navy-soft">عطاؤك هذا العام</span><b className="font-display text-[clamp(48px,6vw,72px)] leading-none">{formatMoney(1250, "ar")}</b><span className="text-sm text-navy-soft">في 7 تبرعات · 4 مشاريع · 3 بلاد</span></div>
              <div className={cn(card, "flex flex-col gap-1")}><span className="text-[13px] text-ink-mute">الزكاة</span><b className="font-display text-[34px] text-pink">{formatMoney(300, "ar")}</b><span className="text-xs text-ink-mute">إيصال واحد</span></div>
              <div className={cn(card, "flex flex-col gap-1")}><span className="text-[13px] text-ink-mute">الأوقاف</span><b className="font-display text-[34px] text-gold">2 لوحتان</b><span className="text-xs text-ink-mute">مائدة · سُقيا</span></div>
            </div>
            <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-[1.4fr_1fr]">
              <div className={cn(card, "flex flex-col gap-3.5")}>
                <b className="font-display text-2xl">أين وصل عطاؤك</b>
                {TRACK.map((p) => (
                  <div key={p[0]} className="flex items-center gap-3">
                    <Image src={p[1]} alt="" width={56} height={48} className="h-12 w-14 rounded-xl object-cover" />
                    <span className="flex min-w-0 flex-1 flex-col gap-1.5"><b className="text-[15px]">{p[0]}</b><span className="block h-1.5 rounded-full bg-ivory-rule"><span className="block h-full rounded-full" style={{ width: `${p[2]}%`, background: p[2] === 100 ? "#00745A" : "#C764A6" }} /></span></span>
                    <span className={cn("whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold", p[3] === "يعمل" ? "bg-green-mint text-green" : "bg-pink-blush text-pink-deep")}>{p[3]}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center gap-3 rounded-3xl bg-green-mint p-5"><span className="flex-1"><b className="font-display text-[22px]">موعد زكاتك</b><div className="text-sm text-ink-body">رمضان · سنذكّرك قبله بأسبوع على واتساب</div></span><Link href="/zakat#ask" className="rounded-full bg-green px-5 py-2.5 font-bold text-white">احسبها</Link></div>
                <div className="flex flex-wrap items-center gap-3 rounded-3xl bg-pink-blush p-5"><span className="flex-1"><b className="font-display text-[22px] text-pink-deep">دائرة وقف «أمي»</b><div className="text-sm text-pink-ink">7 من 12 أوقفن · 62%</div></span><button type="button" onClick={() => setTab(5)} className="rounded-full bg-pink px-5 py-2.5 font-bold text-white">ادعُ أخريات</button></div>
                <button type="button" onClick={() => { add({ slug: "gaza-orphans", title: "اكفل أيتام غزة", img: IMG.family, amount: 50, kind: "كفالة" }); router.push("/cart"); }} className="rounded-3xl border border-dashed border-green-line bg-white p-4 text-[15px]">↻ كرّر تبرعك الأخير · كفالة أيتام غزة {formatMoney(50, "ar")}</button>
              </div>
            </div>
          </>
        )}

        {tab === 1 && (
          <>
            <div className="mb-3.5 flex flex-wrap items-center gap-2">
              {RF.map((l, i) => <button key={l} type="button" onClick={() => setRf(i)} className={cn("h-10 rounded-full px-4 text-sm", i === rf ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white")}>{l}</button>)}
              <Link href="/receipt/annual-2026" className="ms-auto grid h-10 place-items-center rounded-full border border-green px-4 text-sm font-bold text-green">إيصال سنوي موحّد PDF</Link>
            </div>
            <div className="overflow-hidden rounded-3xl bg-white">
              {receipts.map((r, i) => (
                <div key={i} className="flex flex-wrap items-center gap-3 border-b border-ivory-rule px-5 py-3.5 last:border-0">
                  <span className="h-3 w-3 shrink-0 rounded" style={{ background: KC[r[1]] }} />
                  <span className="flex min-w-0 flex-[1_1_200px] flex-col"><b>{r[0]}</b><span className="text-xs text-ink-mute">{r[1]} · {r[3]} · <span dir="ltr">{r[4]}</span></span></span>
                  <b className="w-20 font-display text-[22px]">{formatMoney(r[2], "ar")}</b>
                  <Link href={`/receipt/${r[4]}`} className="font-bold text-green">PDF</Link>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 2 && (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {[["سهمان في", "مائدة إطعام", "عن روح الوالدة", "يعمل · 12.03.2026"], ["أسهمٌ في", "سُقيا الماء", "عن والدَي مريم", "8 أسهم حتى الآن"]].map((p) => (
              <div key={p[1]} className="rounded-3xl bg-[linear-gradient(135deg,#ECE8DE,#F8F6F0_45%,#E4DCCB)] p-3">
                <div className="flex flex-col items-center gap-1.5 rounded-[18px] border-[1.5px] border-[#CFC6B2] px-4 py-6 text-center">
                  <span className="font-display text-[15px] text-[#7d7462]">بسم الله الرحمن الرحيم</span>
                  <span className="font-display text-[17px] text-[#5e5646]">{p[0]}</span>
                  <b className="font-display text-[32px] text-green">{p[1]}</b>
                  <span className="font-display text-[17px] text-[#5e5646]">وقفٌ لله تعالى</span>
                  <span className="font-display text-[22px]">{p[2]}</span>
                  <span className="text-xs text-[#7d7462]">{p[3]}</span>
                </div>
                <div className="mt-2.5 flex gap-2"><Link href="/certificate/HSV-482913" className="flex-1 rounded-full bg-white py-2.5 text-center text-sm font-bold">الشهادة</Link><Link href="/waqf#build" className="flex-1 rounded-full bg-green py-2.5 text-center text-sm font-bold text-white">زِد أسهمك</Link></div>
              </div>
            ))}
            <Link href="/waqf#build" className="grid min-h-[200px] place-items-center rounded-3xl border-2 border-dashed border-gold-soft font-display text-2xl text-gold-ink">+ وقف جديد</Link>
          </div>
        )}

        {tab === 3 && (
          <div className="flex flex-col gap-3">
            {SUBS.map((s, i) => {
              const p = !!paused[i];
              return (
                <div key={s[0]} className={cn(card, "flex flex-wrap items-center gap-3.5")}>
                  <span className="flex flex-[1_1_220px] flex-col"><b className="font-display text-[22px]">{s[0]}</b><span className="text-[13px] text-ink-mute">تذكير {s[3]} بـ {formatMoney(s[1], "ar")} · التذكير القادم {p ? "—" : s[2]}</span></span>
                  <span className={cn("rounded-full px-3 py-1 text-[13px] font-bold", p ? "bg-ivory-rule text-ink-mute" : "bg-green-mint text-green")}>{p ? "موقوف" : "مفعّل"}</span>
                  <button type="button" onClick={() => setPaused({ ...paused, [i]: !p })} className="h-[42px] rounded-full border border-navy px-[18px] font-bold">{p ? "فعّل التذكير" : "أوقف التذكير"}</button>
                  <Link href="/gaza-orphans" className="grid h-[42px] place-items-center rounded-full bg-green px-[18px] font-bold text-white">تبرّع الآن</Link>
                </div>
              );
            })}
            <span className="text-[13px] text-ink-mute">هذه تذكيرات فقط بالبريد أو واتساب: لا يُخصم من بطاقتك شيء تلقائيًا، وتتبرع بنفسك متى شئت.</span>
          </div>
        )}

        {tab === 4 && (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
            <div className={cn(card, "flex flex-col gap-2.5")}><b className="font-display text-2xl">حاسبتك المحفوظة</b><div className="flex justify-between"><span className="text-ink-mute">صافي المال (آخر حساب)</span><b>{formatMoney(12000, "ar")}</b></div><div className="flex justify-between"><span className="text-ink-mute">الزكاة</span><b className="text-green">{formatMoney(300, "ar")}</b></div><Link href="/zakat#ask" className="self-start rounded-full bg-green px-5 py-2.5 font-bold text-white">حدّث الحساب</Link></div>
            <div className={cn(card, "flex flex-col gap-2.5")}><b className="font-display text-2xl">تذكير الحول</b><span className="text-[15px] text-ink-body">رمضان من كل عام · قبل أسبوع · واتساب</span><label className="flex items-center gap-2.5"><input type="checkbox" checked={remind} onChange={() => setRemind(!remind)} className="h-5 w-5 accent-green" />التذكير مفعّل</label></div>
            <div className="flex flex-col gap-2 rounded-3xl bg-green-mint p-6"><b className="font-display text-2xl text-green">زكاتك السابقة</b><span className="text-[15px]">1447 هـ · {formatMoney(300, "ar")} · فلسطين، السودان، #هي_السند</span></div>
          </div>
        )}

        {tab === 5 && (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <div className="flex flex-col gap-2.5 rounded-3xl bg-pink-blush p-6"><span className="text-sm font-bold text-pink-deep">دائرة وقف</span><b className="font-display text-[26px]">دائرة «أمي» · بئر ماء</b><div className="h-2 rounded-full bg-white"><div className="h-full w-[62%] rounded-full bg-pink" /></div><span className="text-sm">7 من 12 أوقفن · 62%</span><div className="flex flex-wrap gap-2"><a href={`https://wa.me/?text=${encodeURIComponent("انضمي إلى دائرة وقف «أمي»")}`} className="rounded-full bg-pink px-5 py-2.5 font-bold text-white">ادعُ عبر واتساب</a><button type="button" onClick={() => navigator.clipboard?.writeText(window.location.href)} className="rounded-full bg-white px-5 py-2.5 text-pink-deep">نسخ الرابط</button></div></div>
            <div className={cn(card, "flex flex-col gap-2.5")}><span className="text-sm font-bold text-pink">صفحة سفيرة · #هي_السند</span><b className="font-display text-[26px]">سند الأسرة</b><div className="h-2 rounded-full bg-pink-blush"><div className="h-full w-[58%] rounded-full bg-pink" /></div><span className="text-sm text-ink-mute">{formatMoney(1450, "ar")} من {formatMoney(2500, "ar")} · 23 متبرعًا</span><Link href="/she-is-the-support#ambassador" className="self-start rounded-full bg-pink-blush px-5 py-2.5 font-bold text-pink-deep">عدّل صفحتك</Link></div>
          </div>
        )}

        {tab === 6 && (
          <form onSubmit={(e) => e.preventDefault()} className={cn(card, "grid grid-cols-1 gap-3.5 md:grid-cols-2")}>
            <label className="label">الاسم<input defaultValue="مريم أحمد" className="field h-[50px]" /></label>
            <label className="label">البريد<input defaultValue="name@email.com" dir="ltr" type="email" className="field h-[50px]" /></label>
            <label className="label">واتساب<input defaultValue="+90 5xx xxx xx xx" dir="ltr" className="field h-[50px]" /></label>
            <label className="label">العملة واللغة<select className="field h-[50px]"><option>USD · العربية</option><option>TRY · Türkçe</option><option>USD · English</option></select></label>
            <label className="flex items-center gap-2.5"><input type="checkbox" defaultChecked className="h-5 w-5 accent-green" />أخفِ اسمي عن قوائم المتبرعين</label>
            <label className="flex items-center gap-2.5"><input type="checkbox" defaultChecked className="h-5 w-5 accent-green" />أرسل لي تقارير المشاريع التي دعمتها</label>
            <div className="col-span-full flex flex-wrap gap-2.5"><button className="h-[50px] rounded-full bg-green px-6 font-bold text-white">حفظ</button><button type="button" className="h-[50px] rounded-full bg-ivory px-5">تسجيل الخروج</button></div>
          </form>
        )}
      </section>
    </>
  );
}
