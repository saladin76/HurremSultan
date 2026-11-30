import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(value: number, locale: string, currency: "USD" | "TRY" = "USD") {
  const tag = locale === "tr" ? "tr-TR" : locale === "ar" ? "en-US" : "en-US";
  const n = Math.round(value).toLocaleString(tag);
  if (currency === "TRY") return `${n} ₺`;
  return locale === "ar" ? `${n}$` : `$${n}`;
}

export function pct(raised: number, goal: number) {
  return goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
}
