"use client";

import { useState } from "react";
import { ShareButtons } from "./share-buttons";

const SIZES = [16, 18, 20, 22];

export function ArticleReader({ paragraphs, quote, title, header, byline, media, related }: { paragraphs: string[]; quote?: string; title: string; header: React.ReactNode; byline: React.ReactNode; media: React.ReactNode; related?: React.ReactNode }) {
  const [fs, setFs] = useState(1);
  return (
    <>
      <div className="mx-auto max-w-[820px] px-4 pt-8 md:px-6 md:pt-16">
        {header}
        <div className="mt-[18px] flex flex-wrap items-center justify-between gap-2.5">
          {byline}
          <div className="flex items-center gap-1.5">
            <span className="text-[13px] text-ink-mute">حجم الخط</span>
            <button type="button" aria-label="تصغير الخط" onClick={() => setFs(Math.max(0, fs - 1))} className="h-[38px] w-[38px] rounded-[10px] border border-ivory-line bg-white">أ-</button>
            <button type="button" aria-label="تكبير الخط" onClick={() => setFs(Math.min(3, fs + 1))} className="h-[38px] w-[38px] rounded-[10px] border border-ivory-line bg-white text-lg">أ+</button>
          </div>
        </div>
      </div>
      {media}
      <article className="mx-auto flex max-w-[720px] flex-col gap-[22px] px-4 pt-8 md:px-6 md:pt-12">
        {paragraphs.map((p, i) =>
          p === "@quote" && quote ? (
            <blockquote key={i} className="my-1.5 rounded-3xl bg-pink-blush px-7 py-[26px] font-display text-[clamp(24px,2.8vw,32px)] leading-[1.4] text-pink-deep">{quote}</blockquote>
          ) : (
            <p key={i} style={{ fontSize: SIZES[fs] }} className="leading-[2] text-[#2a4a53]">{p}</p>
          ),
        )}
        {related}
        <div className="flex flex-wrap items-center gap-2 border-t border-ivory-line pt-5">
          <span className="me-auto text-sm text-ink-mute">شارك المقال</span>
          <ShareButtons title={title} save={false} />
        </div>
      </article>
    </>
  );
}
