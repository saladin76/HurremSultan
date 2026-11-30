import { cn } from "@/lib/utils";

export function SectionTitle({ kicker, title, sub, className, center, tone = "pink", as: As = "h2" }: { kicker?: React.ReactNode; title: React.ReactNode; sub?: React.ReactNode; className?: string; center?: boolean; tone?: "pink" | "green" | "gold"; as?: "h1" | "h2" | "h3" }) {
  const bar = { pink: "bg-pink", green: "bg-green", gold: "bg-gold" }[tone];
  return (
    <div className={cn(center && "text-center", className)}>
      {kicker && <span className="font-bold text-pink">{kicker}</span>}
      <As className="text-[clamp(30px,3.6vw,44px)] font-bold leading-[1.15]">{title}</As>
      <div className={cn("mt-2.5 h-1 w-14 rounded", bar, center && "mx-auto")} />
      {sub && <p className="mt-4 max-w-2xl text-[17px] leading-[1.8] text-ink-body">{sub}</p>}
    </div>
  );
}
