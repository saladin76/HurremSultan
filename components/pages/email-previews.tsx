"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { EMAIL_GROUPS, EMAIL_TEMPLATES } from "@/emails/templates";
import { renderEmail, renderWhatsApp } from "@/emails/render";
import { MARK } from "@/lib/data/images";
import { cn } from "@/lib/utils";

export function EmailPreviews() {
  const [key, setKey] = useState(EMAIL_TEMPLATES[0].key);
  const [view, setView] = useState<"email" | "wa">("email");
  const [mobile, setMobile] = useState(false);
  const t = EMAIL_TEMPLATES.find((x) => x.key === key)!;
  const [origin, setOrigin] = useState("");
  useEffect(() => { setOrigin(window.location.origin); }, []);
  const html = useMemo(() => renderEmail(t, {}, { baseUrl: origin }), [t, origin]);

  return (
    <div className="container flex flex-col gap-6 py-8 lg:flex-row">
      <aside className="flex w-full shrink-0 flex-col gap-1 rounded-3xl bg-white p-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-120px)] lg:w-[340px] lg:overflow-auto">
        <div className="mb-1.5 flex items-center gap-2.5"><Image src={MARK} alt="" width={40} height={40} className="h-10 w-auto" /><span><b className="font-display text-[22px]">قوالب البريد التلقائي</b><div className="text-xs text-ink-mute">{EMAIL_TEMPLATES.length} قالبًا · كل حدث له رسالته</div></span></div>
        {EMAIL_GROUPS.map((g) => (
          <div key={g} className="flex flex-col gap-0.5">
            <span className="mt-3 px-2 text-xs font-bold text-ink-mute">{g}</span>
            {EMAIL_TEMPLATES.filter((x) => x.group === g).map((x) => (
              <button key={x.key} type="button" onClick={() => setKey(x.key)} className={cn("flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-sm", x.key === key ? "bg-ivory font-bold" : "hover:bg-ivory")}>
                <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: x.color }} />{x.name}
              </button>
            ))}
          </div>
        ))}
      </aside>
      <main className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex flex-wrap items-start gap-3">
          <div className="min-w-0 flex-1"><span className="text-[13px] text-ink-mute">{t.group} · <code dir="ltr">{t.key}</code></span><h1 className="mt-0.5 text-[40px] font-bold leading-tight">{t.name}</h1></div>
          <div className="flex rounded-full border border-ivory-line bg-white p-1">
            {([["email", "البريد"], ["wa", "واتساب"]] as const).map(([v, l]) => <button key={v} type="button" onClick={() => setView(v)} className={cn("h-9 rounded-full px-4 text-sm", view === v ? "bg-navy font-bold text-white" : "")}>{l}</button>)}
          </div>
          {view === "email" && <button type="button" onClick={() => setMobile(!mobile)} className="h-11 rounded-full border border-ivory-line bg-white px-4 text-sm">{mobile ? "عرض الحاسوب" : "عرض الجوال"}</button>}
          <a href={`/api/emails/${t.key}`} target="_blank" rel="noreferrer" className="grid h-11 place-items-center rounded-full border border-green px-4 text-sm font-bold text-green">HTML</a>
        </div>
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
          <div className="rounded-2xl bg-white px-4 py-3.5"><span className="text-xs text-ink-mute">يُرسل عند</span><b className="block text-[15px] leading-normal">{t.trigger}</b></div>
          <div className="rounded-2xl bg-white px-4 py-3.5"><span className="text-xs text-ink-mute">التوقيت</span><b className="block text-[15px] leading-normal">{t.timing}</b></div>
          <div className="rounded-2xl bg-white px-4 py-3.5"><span className="text-xs text-ink-mute">العنوان</span><b className="block text-[15px] leading-normal">{t.subject}</b><span className="text-xs text-ink-mute">{t.pre}</span></div>
        </div>
        {view === "email" ? (
          <iframe title={t.name} srcDoc={html} className={cn("mx-auto h-[1000px] rounded-3xl border border-ivory-line bg-[#EEE9DF] transition-all", mobile ? "w-[390px]" : "w-full max-w-[640px]")} />
        ) : (
          <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-3xl bg-[#ECE5DD]">
            <div className="flex items-center gap-2.5 bg-navy p-3.5 text-white"><span className="grid h-10 w-10 place-items-center rounded-full bg-white"><Image src={MARK} alt="" width={30} height={30} className="h-[30px] w-auto" /></span><span><b>وقف حُرّم سلطان</b><div className="text-xs text-navy-soft">حساب أعمال موثّق</div></span></div>
            <div className="flex min-h-[320px] flex-col gap-2 p-3.5">
              <span className="self-center rounded-lg bg-[#E1F2FB] px-2.5 py-1 text-xs text-[#555]">اليوم</span>
              <div className="max-w-[86%] self-start whitespace-pre-line rounded-[10px] rounded-tr-none bg-white px-3 py-2 text-[15px] leading-relaxed shadow-sm">
                {t.img && <img src={t.img} alt="" className="mb-2 h-[150px] w-full rounded-[10px] object-cover" />}
                {renderWhatsApp(t)}
                <div className="mt-0.5 text-left text-[11px] text-[#8a8a8a]">10:42</div>
                {t.cta && <span className="mt-1.5 block border-t border-[#E3E3E3] pt-2 text-center text-[#027eb5]">{t.cta}</span>}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
