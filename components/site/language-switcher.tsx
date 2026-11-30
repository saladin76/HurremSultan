"use client";

import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from "@/lib/locales";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  return (
    <div className={cn("flex rounded-full p-[3px]", tone === "dark" ? "bg-white/10" : "bg-ivory", className)}>
      {SUPPORTED_LOCALES.map((l: Locale) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() =>
            // @ts-expect-error -- params of the current dynamic route are forwarded unchanged
            router.replace({ pathname, params }, { locale: l })
          }
          className={cn(
            "h-[30px] rounded-full px-3 text-[13px]",
            l === locale ? (tone === "dark" ? "bg-white font-bold text-ink" : "bg-white font-bold text-ink shadow-sm") : tone === "dark" ? "text-green-mint" : "text-ink-mute",
          )}
        >
          {LOCALE_LABELS[l]}
        </button>
      ))}
    </div>
  );
}
