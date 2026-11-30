import { cn } from "@/lib/utils";

export function Progress({ value, tone = "green", className }: { value: number; tone?: "green" | "pink" | "gold" | "blue"; className?: string }) {
  const bar = { green: "bg-gradient-to-l from-green to-green-mid", pink: "bg-pink", gold: "bg-gold", blue: "bg-blue" }[tone];
  return (
    <div className={cn("h-2 rounded-full bg-green-mint", className)} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn("h-full rounded-full", bar)} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
