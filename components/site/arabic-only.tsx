import { getLocale, getTranslations } from "next-intl/server";

/** Pages whose copy exists only in Arabic so far render RTL inside EN/TR chrome. */
export async function ArabicOnly({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  if (locale === "ar") return <>{children}</>;
  const t = await getTranslations("common");
  return (
    <>
      <div className="container mt-4"><p className="rounded-2xl bg-gold-cream px-4 py-2.5 text-sm text-gold-ink">{t("arabicOnly")}</p></div>
      <div dir="rtl" lang="ar" style={{ ["--font-text" as string]: '"Thmanyah Serif Display","IBM Plex Sans Arabic",sans-serif', ["--font-display" as string]: '"Thmanyah Serif Display","IBM Plex Sans Arabic",sans-serif' }} className="font-sans">
        {children}
      </div>
    </>
  );
}
