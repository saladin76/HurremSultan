"use client";

import * as A from "@radix-ui/react-accordion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** FAQ accordion of the approved design (`components/ui/accordion.tsx`). */
export default function Faq({ items, className, defaultOpen = 0 }: { items: { q: string; a: ReactNode }[]; className?: string; defaultOpen?: number }) {
  return (
    <A.Root type="single" collapsible defaultValue={defaultOpen >= 0 ? `i${defaultOpen}` : undefined} className={cn("flex flex-col gap-3", className)}>
      {items.map((f, i) => (
        <A.Item key={i} value={`i${i}`} className="rounded-[18px] border border-ivory-line bg-white">
          <A.Header>
            <A.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-start text-lg font-bold text-ink">
              <span>{f.q}</span>
              <span className="text-green group-data-[state=open]:hidden">+</span>
              <span className="hidden text-green group-data-[state=open]:inline">−</span>
            </A.Trigger>
          </A.Header>
          <A.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="whitespace-pre-line px-6 pb-5 leading-[1.8] text-ink-body">{f.a}</div>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
