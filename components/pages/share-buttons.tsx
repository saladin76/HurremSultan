"use client";

import { useState } from "react";
import { HeartIcon, LinkIcon, WhatsIcon } from "@/components/site/icons";

export function ShareButtons({ title, save = true }: { title: string; save?: boolean }) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const btn = "flex h-10 items-center gap-2 rounded-full border border-ivory-line bg-white px-4 text-sm";
  return (
    <div className="mt-1 flex flex-wrap gap-2.5">
      <button type="button" className={btn} onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`, "_blank", "noopener")}><WhatsIcon className="text-green" />واتساب</button>
      <button type="button" className={btn} onClick={() => { navigator.clipboard?.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1500); }}><LinkIcon className="text-green" />{copied ? "تم النسخ" : "نسخ الرابط"}</button>
      {save && <button type="button" className={btn} onClick={() => setSaved((v) => !v)} aria-pressed={saved}><HeartIcon filled={saved} className="text-pink" />{saved ? "محفوظ" : "حفظ"}</button>}
    </div>
  );
}
