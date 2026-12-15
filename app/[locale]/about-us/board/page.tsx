import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import { miaPath, slugFor } from "@/lib/minbar/routes";
import { localizedText } from "@/lib/site-pages/ambassadors";
import { BOARD_GROUPS, type BoardMember } from "@/lib/site-pages/board";
import { getPublicBoard } from "@/lib/site-pages/service";

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Board" });
  return buildPageMetadata(locale, { title: t("title"), description: t("lead"), path: `/${slugFor("about", locale)}/board` });
}

/**
 * Board of trustees and executive management (checklist 113): photo, name, role and bio of
 * each published member, edited at `/dashboard/site-pages/board`. While none is published
 * the page says the names are coming instead of showing placeholders.
 */
export default async function BoardPage({ params }: Props) {
  const { locale } = await params;
  const [t, members] = await Promise.all([
    getTranslations({ locale, namespace: "Board" }),
    getPublicBoard().catch((): BoardMember[] => []),
  ]);
  const groups = BOARD_GROUPS.map((group) => ({ group, list: members.filter((m) => m.group === group) })).filter((g) => g.list.length > 0);
  return (
    <div className="site-container py-10 md:py-16">
      <Link href={miaPath("about", locale)} className="text-sm font-bold text-blue underline-offset-4 hover:underline">{t("back")}</Link>
      <h1 className="mt-3 font-display text-[clamp(30px,3.6vw,44px)] font-bold">{t("title")}</h1>
      <p className="mt-2 max-w-[60ch] text-[17px] leading-8 text-ink-body">{t("lead")}</p>
      {groups.length === 0 ? (
        <p role="status" className="mt-10 rounded-3xl bg-white p-8 text-center text-[17px] text-ink-body">{t("empty")}</p>
      ) : groups.map(({ group, list }) => (
        <section key={group} aria-labelledby={`board-${group}`} className="mt-12">
          <h2 id={`board-${group}`} className="mb-6 font-display text-2xl font-bold">{t(group === "board" ? "boardTitle" : "executiveTitle")}</h2>
          <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((m) => {
              const name = localizedText(m.name, locale), role = localizedText(m.role, locale), bio = localizedText(m.bio, locale);
              return (
                <li key={m.id} className="flex flex-col gap-3 rounded-3xl bg-white p-6">
                  <div className="relative h-28 w-28 overflow-hidden rounded-full bg-ivory-rule">
                    <Image src={m.photo} alt={name} fill sizes="112px" className="object-cover" />
                  </div>
                  <h3 className="text-xl font-bold">{name}</h3>
                  {role ? <p className="text-sm font-bold text-blue">{role}</p> : null}
                  {bio ? <p className="text-[15px] leading-7 text-ink-body">{bio}</p> : null}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
