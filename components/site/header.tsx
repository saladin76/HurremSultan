"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { MARK, NISA } from "@/lib/data/images";
import { useCart } from "@/lib/store/cart";
import { cn } from "@/lib/utils";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "./icons";
import { LanguageSwitcher } from "./language-switcher";

export const NAV = [
  { key: "about", href: "/about-us" },
  { key: "projects", href: "/projects" },
  { key: "waqf", href: "/waqf" },
  { key: "zakat", href: "/zakat" },
  { key: "hisanad", href: "/she-is-the-support" },
  { key: "news", href: "/news" },
  { key: "involved", href: "/get-involved" },
] as const;

const round = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ivory-line bg-white text-ink hover:border-green/40";

export function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const count = useCart((s) => s.items.length);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <div className="no-print bg-navy text-[13px] text-green-mint">
        <div className="container flex items-center gap-3 py-1.5">
          <span className="hidden flex-1 sm:block">{t("brand.tagline")} · info@hurremsultanvakfi.org</span>
          <span className="flex-1 sm:hidden" />
          <LanguageSwitcher />
          <span className="rounded-full border border-navy-line px-3 py-1" dir="ltr">{locale === "tr" ? "₺ TRY" : "$ USD"}</span>
        </div>
      </div>
      <header className="no-print sticky top-0 z-40 border-b border-ivory-line bg-white/95 backdrop-blur">
        <div className="container flex items-center gap-3 py-2.5 lg:gap-6 lg:py-3.5">
          <button type="button" aria-label={t("nav.menu")} onClick={() => setOpen((v) => !v)} className={cn(round, "lg:hidden")}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-2.5 lg:flex-none">
            <Image src={MARK} alt="" width={50} height={50} className="h-9 w-auto lg:h-[50px]" priority />
            <span className="truncate font-display text-[15px] font-extrabold text-green sm:text-[17px] lg:text-[23px]">{t("brand.name")}</span>
          </Link>
          <Image src={NISA} alt={t("brand.nisa")} width={50} height={50} className="h-9 w-auto lg:h-[50px]" />
          <nav className="hidden flex-1 flex-wrap gap-x-5 gap-y-1 text-base lg:flex">
            {NAV.map((n) => {
              const active = pathname === n.href || pathname.startsWith(n.href + "/");
              return (
                <Link key={n.key} href={n.href} className={cn(n.key === "hisanad" ? "text-pink" : "text-ink", active ? "font-bold text-green" : "font-medium", "hover:text-green")}>
                  {t(`nav.${n.key}`)}
                </Link>
              );
            })}
          </nav>
          <Link href="/search" aria-label={t("nav.search")} className={cn(round, "hidden sm:grid")}><SearchIcon /></Link>
          <Link href="/account" aria-label={t("nav.account")} className={round}><UserIcon /></Link>
          <Link href="/cart" aria-label={t("nav.cart")} className={cn(round, "relative")}>
            <BagIcon />
            {mounted && count > 0 && <span className="absolute -top-1 -end-1 grid h-5 min-w-5 place-items-center rounded-full bg-pink px-1 text-[11px] font-bold text-white">{count}</span>}
          </Link>
          <Link href="/projects" className="hidden rounded-full bg-green px-6 py-3 font-bold text-white hover:bg-green-dark lg:inline-block">{t("nav.donate")}</Link>
        </div>
        {open && (
          <nav className="container flex flex-col pb-5 text-[17px] lg:hidden">
            {NAV.map((n) => (
              <Link key={n.key} href={n.href} className={cn("border-b border-ivory-rule py-3", n.key === "hisanad" ? "text-pink" : "text-ink")}>{t(`nav.${n.key}`)}</Link>
            ))}
            <Link href="/search" className="border-b border-ivory-rule py-3">{t("nav.search")}</Link>
            <Link href="/projects" className="mt-3.5 rounded-full bg-green py-3.5 text-center font-bold text-white">{t("nav.donate")}</Link>
          </nav>
        )}
      </header>
    </>
  );
}
