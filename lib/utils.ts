import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(value: number, locale: string, currency: "USD" | "TRY" = "USD") {
  const tag = locale === "tr" ? "tr-TR" : locale === "ar" ? "en-US" : "en-US";
  const n = Math.round(value).toLocaleString(tag);
  if (currency === "TRY") return `\u2066${n} ₺\u2069`;
  // Left-to-right isolate keeps "10,000$" from being reordered to "$10,000" inside RTL text.
  return locale === "ar" ? `\u2066${n}$\u2069` : `$${n}`;
}

export function pct(raised: number, goal: number) {
  return goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
}
