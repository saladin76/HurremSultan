"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { cartTotal, lineTotal, useCart, useLastDonation, type CartItem } from "@/lib/store/cart";
import { BANKS, ORG } from "@/lib/data/site";
import { IMG, NISA } from "@/lib/data/images";
import { cn, formatMoney } from "@/lib/utils";
import { useLocale } from "next-intl";
import { BANKS_LOCALE, TRY_PER_USD } from "@/lib/locales";

const fmt = (x: number) => formatMoney(x, "ar");
const STEPS = ["السلة", "بياناتك", "الدفع", "تم"];
const METHODS = [["بطاقة", "Visa · Mastercard · Troy"], ["Apple / Google Pay", "بلمسة واحدة"], ["PayPal", "حسابك في PayPal"], ["تحويل بنكي", "IBAN"]];
const TIPS = [0, 5, 10, 15];

function tone(kind?: string) {
  if (kind?.includes("زكاة")) return { c: "#C764A6", tag: "bg-pink-blush text-pink-deep", group: "z" };
  if (kind?.includes("وقف")) return { c: "#C9A227", tag: "bg-gold-cream text-gold-ink", group: "w" };
  if (kind?.includes("كفالة")) return { c: "#215292", tag: "bg-blue-soft text-blue", group: "s" };
  if (kind?.includes("#هي_السند")) return { c: "#C764A6", tag: "bg-pink-blush text-pink-deep", group: "s" };
  return { c: "#00745A", tag: "bg-green-mint text-green", group: "s" };
}
const receiptsLabel = (n: number) => (n === 1 ? "إيصال واحد" : n === 2 ? "إيصالان منفصلان" : `${n} إيصالات منفصلة`);

/** Turkish domestic card scheme (Troy) — always issued in Türkiye. */
const isTroy = (card: string) => /^(9792|65)/.test(card.replace(/\D/g, ""));

/**
 * Turkish-card rule (checklist §6, items 37–41): a card issued in Türkiye is charged in TRY only,
 * whatever the display currency. Stage 1 detects it from the visitor's country or a +90 phone;
 * stage 2 (BIN lookup from Ziraat) and the bank's currency-decline code come with the POS integration.
 */
export function Checkout({ country = "" }: { country?: string }) {
  const { items, remove, setQty, add, clear } = useCart();
  const setLast = useLastDonation((s) => s.set);
  const last = useLastDonation((s) => s.last);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);
  const [tip, setTip] = useState(1);
  const [method, setMethod] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [anon, setAnon] = useState(false);
  const [remind, setRemind] = useState(true);
  const [done, setDone] = useState<{ ref: string; total: number; items: CartItem[]; receipts: number } | null>(null);
  const [copied, setCopied] = useState(false);
  const locale = useLocale();
  const [phone, setPhone] = useState("");
  const [card, setCard] = useState("");
  const [declined, setDeclined] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [step]);

  const sub = cartTotal(items);
  const nonZakat = items.filter((i) => !i.kind?.includes("زكاة")).reduce((s, i) => s + lineTotal(i), 0);
  const tipAmt = (nonZakat * TIPS[tip]) / 100;
  const total = sub + tipAmt;
  const receipts = new Set(items.map((i) => tone(i.kind).group)).size || 1;
  const [ref] = useState(() => `HSV-${Math.floor(100000 + Math.random() * 900000)}`);
  const emailOk = /.+@.+\..+/.test(email);
  const turkish = country === "TR" || /^(\+|00)\s*90/.test(phone.trim());
  const tryAmount = Math.round(total * TRY_PER_USD);
  const finish = () => {
    const snapshot = [...items, ...(tipAmt ? [{ id: "tip", slug: "operations", title: "دعم تشغيل الوقف", img: IMG.mosque, amount: Math.round(tipAmt), kind: "تشغيل" }] : [])];
    setLast({ ref, name: anon ? "متبرع كريم" : name, total, items: snapshot, date: new Date().toISOString(), method: METHODS[method][0] });
    setDone({ ref, total, items: snapshot, receipts });
    clear();
    setStep(3);
  };

  const next = () => {
    if (step === 0 && items.length === 0) return;
    if (step === 1 && (!name.trim() || !emailOk)) return;
    if (step === 2) {
      // A Turkish card that slipped past detection is refused by the bank for the currency (demo: Troy BIN).
      if (method === 0 && !turkish && isTroy(card)) { setDeclined(true); return; }
      finish();
      return;
    }
    setStep(step + 1);
  };

  if (!mounted) return <div className="container min-h-[60vh] py-16" />;

  return (
    <>
      <div className="border-b border-ivory-line bg-white">
        <div className="mx-auto flex max-w-[1180px] items-center justify-center gap-1 px-3 py-3 md:gap-1.5">
          {STEPS.map((n, i) => (
            <button key={n} type="button" onClick={() => i < step && step < 3 && setStep(i)} className={cn("flex items-center gap-2 px-1.5 py-1.5 text-[15px] md:px-2", i === step ? "font-bold text-ink" : "text-ink-mute")}>
              <span className={cn("grid h-7 w-7 place-items-center rounded-full text-[13px] font-bold", i < step ? "bg-green text-white" : i === step ? "bg-pink text-white" : "bg-ivory-rule text-ink-mute")}>{i < step ? "✓" : i + 1}</span>
              <span className={cn(i !== step && "hidden sm:inline")}>{n}</span>
            </button>
          ))}
          <span className="ms-4 hidden items-center gap-1.5 text-[13px] text-ink-mute md:flex">🔒 اتصال آمن</span>
        </div>
      </div>

      {step < 3 ? (
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-8 px-3.5 pb-20 pt-8 md:px-6 md:pt-11 lg:grid-cols-[1fr_400px] lg:gap-12">
          <div className="flex flex-col gap-5">
            {step === 0 && (
              <>
                <h1 className="text-[clamp(38px,4.4vw,52px)] font-bold leading-[1.05]">سلّة العطاء</h1>
                <p className="text-[17px] text-ink-body">كل عطاء يحتفظ بنيّته: الزكاة زكاة، والوقف وقف، ولكلٍّ إيصاله.</p>
                {items.map((it) => {
                  const tn = tone(it.kind);
                  return (
                    <article key={it.id} className="flex flex-wrap items-center gap-4 rounded-3xl bg-white p-4 sm:flex-nowrap">
                      <Image src={it.img} alt="" width={110} height={92} className="h-[92px] w-[110px] rounded-2xl object-cover" />
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                        <span className={cn("self-start rounded-full px-2.5 py-0.5 text-xs font-bold", tn.tag)}>{it.kind ?? "صدقة"}</span>
                        <b className="font-display text-[22px] leading-tight">{it.title}</b>
                        <span className="text-sm text-ink-mute">{it.remind ? "مرة واحدة · تذكير شهري" : "مرة واحدة"}{it.giftTo ? ` · ${it.giftTo}` : ""}</span>
                      </div>
                      <div className="flex w-full items-center justify-between gap-2.5 sm:w-auto sm:flex-col sm:items-end">
                        <b className="font-display text-[26px]">{fmt(lineTotal(it))}</b>
                        <div className="flex gap-1.5">
                          {[1, 2, 3].map((m) => <button key={m} type="button" onClick={() => setQty(it.id, m)} className={cn("h-9 w-10 rounded-[10px] text-sm", (it.qty ?? 1) === m ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white")}>×{m}</button>)}
                          <button type="button" aria-label="إزالة" onClick={() => remove(it.id)} className="h-9 w-9 rounded-[10px] border border-ivory-line bg-white text-ink-mute">✕</button>
                        </div>
                      </div>
                    </article>
                  );
                })}
                {items.length === 0 && (
                  <div className="flex flex-col items-center gap-3 rounded-3xl bg-white p-7 text-center">
                    <b className="font-display text-[26px]">سلتك فارغة</b>
                    <span className="text-ink-mute">ابدأ بأحد هذه:</span>
                    <div className="flex flex-wrap justify-center gap-2">
                      <Link href="/zakat" className="rounded-full bg-green-mint px-5 py-2.5">زكاتك</Link>
                      <Link href="/waqf" className="rounded-full bg-green-mint px-5 py-2.5">وقف</Link>
                      <Link href="/solar-well-6" className="rounded-full bg-green-mint px-5 py-2.5">البئر السادسة</Link>
                    </div>
                  </div>
                )}
                {last && (
                  <button type="button" onClick={() => last.items.filter((i) => i.slug !== "operations").forEach(({ id: _id, ...rest }) => add(rest))} className="flex items-center gap-2.5 self-start rounded-full border border-ivory-line bg-white px-5 py-3 text-[15px]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00745A" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5" /><path d="M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5" /></svg>
                    كرّر تبرعك الأخير · {fmt(last.total)}
                  </button>
                )}
              </>
            )}

            {step === 1 && (
              <>
                <h1 className="text-[clamp(38px,4.4vw,52px)] font-bold leading-[1.05]">من المتبرع؟</h1>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <Link href="/account" className="grid h-[54px] flex-1 place-items-center rounded-2xl border border-field bg-white font-bold">المتابعة بحساب Google</Link>
                  <Link href="/account" className="grid h-[54px] flex-1 place-items-center rounded-2xl border border-field bg-white font-bold">رمز على بريدي</Link>
                </div>
                <div className="flex items-center gap-3 text-[13px] text-ink-mute"><span className="h-px flex-1 bg-ivory-line" />أو أكمل كضيف<span className="h-px flex-1 bg-ivory-line" /></div>
                <div className="grid grid-cols-1 gap-3.5 rounded-3xl bg-white p-6 sm:grid-cols-2">
                  <label className="label">الاسم<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك" className="field" /></label>
                  <label className="label">البريد الإلكتروني<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="لإرسال الإيصالات" className={cn("field", email && !emailOk && "border-pink")} dir="ltr" /></label>
                  <label className="label sm:col-span-2">واتساب (اختياري)<input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+90 …" dir="ltr" className="field" /></label>
                </div>
                <div className="flex flex-col gap-3 rounded-3xl bg-white px-6 py-5">
                  <label className="flex items-center gap-3"><input type="checkbox" checked={anon} onChange={() => setAnon(!anon)} className="h-[22px] w-[22px] accent-green" />أخفِ اسمي عن قوائم المتبرعين</label>
                  <label className="flex items-center gap-3"><input type="checkbox" checked={remind} onChange={() => setRemind(!remind)} className="h-[22px] w-[22px] accent-green" />ذكّرني بموعد زكاتي العام القادم</label>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h1 className="text-[clamp(38px,4.4vw,52px)] font-bold leading-[1.05]">كيف تدفع؟</h1>
                <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
                  {METHODS.map((m, i) => (
                    <button key={m[0]} type="button" onClick={() => setMethod(i)} className={cn("flex flex-col items-start gap-0.5 rounded-2xl p-3.5 text-start", i === method ? "border-2 border-green bg-green-mint text-green" : "border border-ivory-line bg-white")}>
                      <b>{m[0]}</b><span className="text-xs opacity-80">{m[1]}</span>
                    </button>
                  ))}
                </div>
                {method === 0 && (
                  <div className="grid grid-cols-2 gap-3.5 rounded-3xl bg-white p-6">
                    <label className="label col-span-2">رقم البطاقة<input inputMode="numeric" autoComplete="cc-number" value={card} onChange={(e) => { setCard(e.target.value); setDeclined(false); }} placeholder="0000 0000 0000 0000" dir="ltr" className="field h-[54px]" /></label>
                    <label className="label">تاريخ الانتهاء<input autoComplete="cc-exp" placeholder="MM / YY" dir="ltr" className="field" /></label>
                    <label className="label">CVC<input autoComplete="cc-csc" placeholder="•••" dir="ltr" className="field" /></label>
                    {turkish ? (
                      <span className="col-span-2 rounded-xl bg-gold-cream px-3.5 py-2.5 text-sm text-gold-ink">
                        ستُخصم من بطاقتك <b>{formatMoney(tryAmount, "ar", "TRY")}</b>، تعادل {fmt(total)} بسعر اليوم. قد يضيف بنكك فرق صرف بسيطًا.
                      </span>
                    ) : (
                      <span className="col-span-2 rounded-xl bg-ivory px-3.5 py-2.5 text-sm text-ink-body">ستُخصم من بطاقتك <b>{fmt(total)}</b>. البطاقات الصادرة في تركيا تُخصم بالليرة التركية فقط.</span>
                    )}
                    {declined && (
                      <div role="alert" className="col-span-2 flex flex-col gap-2.5 rounded-2xl border border-gold-soft bg-gold-cream p-4">
                        <b className="text-gold-ink">بطاقتك صادرة في تركيا، فيقبلها البنك بالليرة فقط.</b>
                        <span className="text-sm text-ink-body">لم يُخصم شيء. أكمل بالمبلغ نفسه بالليرة، دون إعادة إدخال بياناتك.</span>
                        <button type="button" onClick={finish} className="h-12 self-start rounded-full bg-green px-6 font-bold text-white">أكمل بـ {formatMoney(tryAmount, "ar", "TRY")}</button>
                      </div>
                    )}
                  </div>
                )}
                {method === 3 && (
                  <div className="flex flex-col gap-3 rounded-3xl bg-white p-6">
                    <span className="text-sm text-ink-mute">حوّل إلى حساب الوقف ثم أرسل صورة الإيصال على واتساب <span dir="ltr">{ORG.whatsapp}</span></span>
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-ivory px-4 py-3">
                      <span dir="ltr" className="font-mono">{BANKS[0].accounts[1].iban}</span>
                      <button type="button" onClick={() => { navigator.clipboard?.writeText(BANKS[0].accounts[1].iban.replace(/\s/g, "")); setCopied(true); }} className="rounded-full bg-green px-4 py-2 text-white">{copied ? "✓ نُسخ" : "نسخ"}</button>
                    </div>
                    <span className="text-[13px] text-ink-mute">Ziraat Bankası · USD · اكتب في الوصف: <b dir="ltr">{ref}</b>{locale === BANKS_LOCALE && <> · <Link href="/bank-accounts" className="underline">كل الحسابات</Link></>}</span>
                  </div>
                )}
                {(method === 1 || method === 2) && <div className="rounded-3xl bg-white p-6 text-ink-body">تُكمل الدفع في نافذة {METHODS[method][0]} الآمنة، ثم تعود هنا تلقائيًا.</div>}
                <p className="text-[13px] text-ink-mute">نسخة العرض هذه لا تُرسل أي دفعة: ربط بوابة الدفع يتم مع الخادم.</p>
              </>
            )}

            <div className="mt-1.5 flex gap-3">
              {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="h-[58px] rounded-full border border-field bg-white px-6">→ رجوع</button>}
              <button type="button" onClick={next} disabled={(step === 0 && items.length === 0) || (step === 1 && (!name.trim() || !emailOk))} className="h-[58px] flex-1 rounded-full bg-green text-lg font-bold text-white hover:bg-green-dark disabled:opacity-50">
                {["متابعة إلى بياناتك", "متابعة إلى الدفع", `أتمم التبرع · ${fmt(total)}`][step]}
              </button>
            </div>
          </div>

          <aside className="relative drop-shadow-[0_16px_30px_rgba(23,62,72,.12)] lg:sticky lg:top-24">
            <div className="flex flex-col gap-3.5 rounded-t-[22px] bg-[#FFFEFA] px-7 pb-5 pt-7">
              <div className="flex items-center justify-between"><b className="font-display text-[28px]">إيصالك</b><span className="text-xs text-ink-mute">يتكوّن وأنت تختار</span></div>
              <div className="border-t-[1.5px] border-dashed border-[#D8D2C4]" />
              {items.map((it) => (
                <div key={it.id} className="flex justify-between gap-3 text-[15px]">
                  <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: tone(it.kind).c }} />{it.title}{(it.qty ?? 1) > 1 ? ` ×${it.qty}` : ""}</span>
                  <b>{fmt(lineTotal(it))}</b>
                </div>
              ))}
              {tipAmt > 0 && <div className="flex justify-between gap-3 text-[15px]"><span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[3px] bg-ink-mute" />دعم تشغيل الوقف</span><b>{fmt(tipAmt)}</b></div>}
              <div className="mt-1 border-t-[1.5px] border-dashed border-[#D8D2C4]" />
              <div className="flex flex-col gap-2">
                <span className="text-sm">ادعم تشغيل الوقف <span className="text-xs text-ink-mute">(اختياري، منفصل عن الزكاة)</span></span>
                <div className="flex gap-1.5">{TIPS.map((p, i) => <button key={p} type="button" onClick={() => setTip(i)} className={cn("h-[38px] flex-1 rounded-full text-[13px]", i === tip ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white")}>{p ? `${p}%` : "لا"}</button>)}</div>
              </div>
              <div className="border-t-[1.5px] border-dashed border-[#D8D2C4]" />
              <div className="flex items-baseline justify-between"><span className="text-[17px]">المجموع</span><b className="font-display text-[46px] text-green">{fmt(total)}</b></div>
              <div className="flex justify-between text-[13px] text-ink-mute"><span>{receiptsLabel(receipts)}</span><span>USD</span></div>
              {name && <span className="text-[13px] text-pink-deep">باسم: {anon ? "متبرع كريم (مخفي)" : name}</span>}
            </div>
            <svg aria-hidden viewBox="0 0 400 18" preserveAspectRatio="none" className="block h-[18px] w-full"><path d={"M0 0 H400 V2 " + Array.from({ length: 40 }, (_, k) => `L${400 - k * 10 - 5} 16 L${400 - k * 10 - 10} 2`).join(" ") + " Z"} fill="#FFFEFA" /></svg>
            <div className="mt-4 flex justify-center gap-4 text-xs text-ink-mute"><span>3D Secure</span><span>·</span><span>إيصال فوري</span><span>·</span><span>MSN 7071</span></div>
          </aside>
        </div>
      ) : (
        done && (
          <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-10 px-3.5 pb-20 pt-10 md:px-6 md:pt-14 lg:grid-cols-[1fr_440px]">
            <div className="flex flex-col gap-4">
              <span className="font-bold text-pink">تقبّل الله منك</span>
              <h1 className="text-[clamp(48px,6vw,72px)] font-bold leading-none">شكرًا<br /><span className="text-green">{anon || !name ? "لك" : name}</span></h1>
              <p className="text-lg leading-[1.85] text-ink-body">وصل عطاؤك {fmt(done.total)}. أرسلنا {receiptsLabel(done.receipts)} إلى {email || "بريدك"}. رقم التبرع <b dir="ltr">{done.ref}</b>.</p>
              <div className="flex flex-col gap-2.5">
                <Link href={`/receipt/${done.ref}`} className="flex items-center justify-between rounded-2xl border border-ivory-line bg-white px-5 py-4"><span className="flex items-center gap-2.5"><span className="h-2.5 w-2.5 rounded-[3px] bg-pink" />الإيصال الرسمي</span><span className="text-green">عرض وطباعة PDF</span></Link>
                {done.items.some((i) => i.kind === "وقف") && <Link href={`/certificate/${done.ref}`} className="flex items-center justify-between rounded-2xl border border-ivory-line bg-white px-5 py-4"><span className="flex items-center gap-2.5"><span className="h-2.5 w-2.5 rounded-[3px] bg-gold" />شهادة الوقف</span><span className="text-green">عرض الشهادة</span></Link>}
                {done.items.filter((i) => !i.slug.startsWith("zakat") && !i.slug.startsWith("waqf") && i.slug !== "operations").slice(0, 2).map((i) => (
                  <Link key={i.id} href={`/${i.slug}`} className="flex items-center justify-between rounded-2xl border border-ivory-line bg-white px-5 py-4"><span className="flex items-center gap-2.5"><span className="h-2.5 w-2.5 rounded-[3px] bg-green" />{i.title}</span><span className="text-green">تتبّع المشروع</span></Link>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3.5 rounded-[20px] bg-green-mint px-5 py-4"><span className="flex-1 text-[15px]">احفظ إيصالاتك وتابع عطاءك في حساب واحد</span><Link href="/account" className="rounded-full bg-green px-5 py-3 font-bold text-white">أنشئ حسابي</Link></div>
            </div>
            <div className="relative flex flex-col items-center gap-4 overflow-hidden rounded-[32px] bg-pink-blush p-9 text-center">
              <svg aria-hidden viewBox="0 0 500 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[120px] w-full"><path d="M0 160 C 140 80, 300 200, 500 110" fill="none" stroke="#C764A6" strokeOpacity=".35" strokeWidth="2.5" /></svg>
              <Image src={NISA} alt="" width={110} height={110} className="h-[110px] w-auto" />
              <b className="font-display text-[40px] leading-[1.1] text-pink-deep">كن سندًا.. وادعُ غيرك</b>
              <p className="max-w-[380px] leading-[1.8]">شارك بطاقة «#هي_السند» مع من تحب. كل من يتبرع عبر رابطك يُضاف إلى دائرتك، ولا يظهر مبلغك إلا إن شئت.</p>
              <div className="relative flex flex-wrap justify-center gap-2.5">
                <a href={`https://wa.me/?text=${encodeURIComponent("كن سندًا معي #هي_السند https://hurremsultanvakfi.org/ar/she-is-the-support")}`} className="rounded-full bg-pink px-6 py-3.5 font-bold text-white">واتساب</a>
                <button type="button" onClick={() => navigator.clipboard?.writeText("https://hurremsultanvakfi.org/ar/she-is-the-support")} className="rounded-full bg-white px-5 py-3.5 text-pink-deep">نسخ الرابط</button>
              </div>
            </div>
          </div>
        )
      )}
    </>
  );
}
