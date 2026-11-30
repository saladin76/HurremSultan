"use client";

import { cn } from "@/lib/utils";

export function Segmented<T extends string | number>({
  options, value, onChange, className, size = "md",
}: { options: { value: T; label: React.ReactNode }[]; value: T; onChange: (v: T) => void; className?: string; size?: "sm" | "md" }) {
  return (
    <div className={cn("flex rounded-full bg-ivory p-1", className)} role="radiogroup">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          onClick={() => onChange(o.value)}
          className={cn(
            "flex-1 whitespace-nowrap rounded-full px-4 transition",
            size === "sm" ? "h-9 text-[13px]" : "h-[42px] text-sm",
            o.value === value ? "bg-white font-bold text-ink shadow-[0_1px_4px_rgba(0,0,0,.08)]" : "text-ink-mute",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function AmountChip({ active, onClick, children, tone = "green", className }: { active: boolean; onClick: () => void; children: React.ReactNode; tone?: "green" | "blue" | "pink" | "gold"; className?: string }) {
  const on = { green: "border-2 border-green bg-green-mint text-green", blue: "border-2 border-blue bg-blue-soft text-blue", pink: "border-2 border-pink bg-pink-blush text-pink-deep", gold: "border-2 border-gold-ink bg-gold-cream text-gold-ink" }[tone];
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={cn("h-[52px] rounded-2xl text-[17px] transition", active ? `${on} font-bold` : "border border-field bg-white text-ink hover:border-green/50", className)}>
      {children}
    </button>
  );
}
