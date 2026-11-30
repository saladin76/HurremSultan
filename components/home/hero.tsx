"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { IMG } from "@/lib/data/images";
import { cn } from "@/lib/utils";

const IMAGES = [IMG.sudan, IMG.yemen, IMG.zakat, IMG.wells];
const LINKS = ["/project/sudan-emergency", "/project/yemen-relief", "/zakat", "/project/solar-well-6"];

export function Hero() {
  const t = useTranslations("home");
  const c = useTranslations("common");
  const slides = t.raw("slides") as { tag: string; title: string; text: string }[];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 7000);
    return () => clearInterval(id);
  }, [slides.length, i]);
  const s = slides[i];
  return (
    <div className="relative flex h-[min(540px,110vw)] min-h-[420px] overflow-hidden rounded-[28px] bg-navy md:h-[540px]">
      {IMAGES.map((src, k) => (
        <Image key={src} src={src} alt="" fill priority={k === 0} sizes="(max-width:1240px) 100vw, 1240px" className={cn("object-cover transition-opacity duration-700", k === i ? "opacity-100" : "opacity-0")} />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(23,62,72,.95)_0%,rgba(23,62,72,.55)_55%,rgba(23,62,72,.1)_100%)] md:bg-[linear-gradient(270deg,rgba(23,62,72,.92)_0%,rgba(23,62,72,.7)_38%,rgba(23,62,72,0)_70%)] md:ltr:bg-[linear-gradient(90deg,rgba(23,62,72,.92)_0%,rgba(23,62,72,.7)_38%,rgba(23,62,72,0)_70%)]" />
      <div className="relative flex max-w-[620px] flex-col justify-end gap-4 p-6 md:p-14">
        <span className="self-start rounded-full bg-pink-blush px-3.5 py-1.5 text-sm font-bold text-pink-deep">{s.tag}</span>
        <h1 className="text-[clamp(34px,5vw,60px)] font-extrabold leading-[1.05] text-white">{s.title}</h1>
        <p className="text-[clamp(15px,1.6vw,19px)] leading-[1.7] text-green-mint">{s.text}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Link href={LINKS[i]} className="rounded-full bg-white px-7 py-3.5 font-bold text-green">{c("donateNow")}</Link>
          <Link href={LINKS[i]} className="rounded-full border border-white/60 px-6 py-3.5 text-white">{c("learnMore")}</Link>
        </div>
        <div className="mt-2 flex gap-2 md:hidden">
          {slides.map((_, k) => (
            <button key={k} type="button" aria-label={`${k + 1}`} onClick={() => setI(k)} className={cn("h-2 rounded-full transition-all", k === i ? "w-8 bg-white" : "w-2 bg-white/40")} />
          ))}
        </div>
      </div>
      <div className="absolute inset-y-7 end-7 hidden w-[300px] flex-col justify-center gap-1.5 md:flex">
        {slides.map((x, k) => (
          <button key={k} type="button" onClick={() => setI(k)} className={cn("flex items-center gap-2.5 rounded-[14px] px-4 py-3 text-start text-[15px] text-white", k === i ? "bg-white/20" : "bg-navy/35 hover:bg-navy/50")}>
            <span className="text-[13px] text-gold-soft">0{k + 1}</span>
            <span>{x.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
