"use client";

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Accent = "emerald" | "teal" | "amber" | "orange" | "violet" | "indigo" | "slate" | "blue" | "rose" | "sky";
// Flat, saturated accents: a -100 icon badge with a -600 icon and a full-strength rail. The
// pale -50 badges and 70%-opacity rails used before made every card read as the same grey.
// Class strings stay literal so Tailwind's scanner can see them.
const ACCENT_CLASSES: Record<Accent, { tile: string; rail: string }> = {
  emerald: { tile: "bg-emerald-100 text-emerald-600", rail: "bg-emerald-500" },
  teal: { tile: "bg-teal-100 text-teal-600", rail: "bg-teal-500" },
  amber: { tile: "bg-amber-100 text-amber-600", rail: "bg-amber-500" },
  orange: { tile: "bg-orange-100 text-orange-600", rail: "bg-orange-500" },
  violet: { tile: "bg-violet-100 text-violet-600", rail: "bg-violet-500" },
  indigo: { tile: "bg-indigo-100 text-indigo-600", rail: "bg-indigo-500" },
  slate: { tile: "bg-slate-100 text-slate-600", rail: "bg-slate-400" },
  blue: { tile: "bg-blue-100 text-blue-600", rail: "bg-blue-600" },
  rose: { tile: "bg-rose-100 text-rose-600", rail: "bg-rose-500" },
  sky: { tile: "bg-sky-100 text-sky-600", rail: "bg-sky-500" },
};

function formatValue(value: number, format?: "money" | "number" | "percent"): string {
  const latn = (n: number, options?: Intl.NumberFormatOptions) => n.toLocaleString("en-US", { numberingSystem: "latn", ...options });
  if (format === "money") return `$${latn(value, { maximumFractionDigits: 2 })}`;
  if (format === "percent") return `${value.toFixed(1)}%`;
  return latn(value, { maximumFractionDigits: 0 });
}

interface StatsMetricCardProps { title: string; value: number; icon: LucideIcon; accent?: Accent; format?: "money" | "number" | "percent"; subtitle?: string; compact?: boolean; variant?: "default" | "hero"; }

export function StatsMetricCard({ title, value, icon: Icon, accent = "slate", format, subtitle, compact, variant = "default" }: StatsMetricCardProps) {
  const colors = ACCENT_CLASSES[accent] ?? ACCENT_CLASSES.slate;
  const isHero = variant === "hero";

  // Presentation rebuilt for legibility. The previous card gave the LABEL more visual weight
  // than the NUMBER (11px label vs 16px value), so a wall of 17 of these read as grey noise.
  // Now: small muted label, large tabular figure, icon as a quiet accent, and a coloured rail
  // that makes the accent scannable at a glance instead of a tiny tinted square.
  const shell = cn(
    "group relative overflow-hidden rounded-xl border border-slate-200 bg-white",
    "shadow-[0_1px_2px_rgba(16,24,40,0.06)] transition-all duration-200",
    compact ? "p-3.5" : "p-4",
    isHero && "ring-2 ring-brand/30 border-brand/40",
  );

  return (
    <div className={shell}>
      <span className={cn("absolute inset-y-0 start-0 w-1", colors.rail)} aria-hidden />
      <div className="flex items-start justify-between gap-3 min-w-0">
        <p className={cn(
          "min-w-0 flex-1 font-semibold leading-snug text-slate-600",
          compact ? "text-[11.5px]" : "text-xs",
        )}>
          {title}
        </p>
        <span className={cn("shrink-0 rounded-lg p-1.5", colors.tile)}>
          <Icon className={compact ? "w-4 h-4" : "w-[18px] h-[18px]"} />
        </span>
      </div>

      <p className={cn(
        "mt-2 font-bold tabular-nums tracking-tight text-slate-900",
        isHero ? "text-[26px] leading-8" : compact ? "text-xl leading-7" : "text-2xl leading-8",
      )}>
        {formatValue(value, format)}
      </p>

      {subtitle && (
        <p className="mt-1 text-[11px] leading-tight text-slate-500 truncate" title={subtitle}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
