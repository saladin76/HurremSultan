import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { categoryLabel, pctOf, projectTitle, type Project } from "@/lib/data/projects";
import { Progress } from "@/components/ui/progress";
import { cn, formatMoney } from "@/lib/utils";
import { AddToCartIcon } from "./add-to-cart";

export function ProjectCard({ p, showAmounts = false, className }: { p: Project; showAmounts?: boolean; className?: string }) {
  const locale = useLocale();
  const t = useTranslations("common");
  const her = p.category === "#هي_السند";
  const pct = pctOf(p);
  const title = projectTitle(p, locale);
  return (
    <article className={cn("flex flex-col overflow-hidden rounded-[22px] bg-white shadow-card", className)}>
      <div className="relative">
        <Image src={p.img} alt="" width={640} height={420} className="block h-[200px] w-full object-cover" />
        <span className={cn("absolute end-3.5 top-3.5 rounded-full px-3 py-1 text-[13px] font-bold", her ? "bg-pink text-white" : "bg-white text-green")}>{categoryLabel(p.category, locale)}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Link href={`/project/${p.slug}`} className="font-display text-[23px] font-bold leading-tight hover:text-green">{title}</Link>
        {locale === "ar" && <span className="text-[13px] text-ink-mute">{p.where}</span>}
        {p.goal ? (
          <>
            <div className="flex justify-between text-sm text-ink-mute">
              <span><b className="text-ink">{formatMoney(p.raised ?? 0, locale)}</b> {t("of")} {formatMoney(p.goal, locale)}</span>
              <span>{pct}%</span>
            </div>
            <Progress value={pct} tone={her ? "pink" : "green"} />
          </>
        ) : (
          locale === "ar" && <span className="text-sm text-ink-mute">{p.note}</span>
        )}
        {showAmounts && (
          <div className="flex gap-1.5">
            {p.amounts.slice(0, 3).map((a) => (
              <Link key={a} href={`/project/${p.slug}?amount=${a}`} className="grid h-10 flex-1 place-items-center rounded-xl border border-field text-sm hover:border-green">{formatMoney(a, locale)}</Link>
            ))}
          </div>
        )}
        <div className="mt-auto flex gap-2">
          <Link href={`/project/${p.slug}`} className="grid h-[46px] flex-1 place-items-center rounded-full bg-green text-[15px] font-bold text-white hover:bg-green-dark">{t("donate")}</Link>
          <AddToCartIcon item={{ slug: p.slug, title: p.title, img: p.img, amount: p.amounts[0], kind: p.type }} />
        </div>
      </div>
    </article>
  );
}
