"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

type Impact = {
  projects: Array<{ title: string; href: string; image: string | null; times: number; lastAt: string }>;
  news: Array<{ title: string; excerpt: string; cover: string | null; createdAt: string; href: string }>;
};

/**
 * "أثر تبرعي" (checklist 107): the projects the donor supported, how donations are spent in general
 * and the foundation's latest news. It promises no per-project report.
 */
export default function MyImpact() {
  const t = useTranslations("account.myImpact");
  const locale = useLocale();
  const [data, setData] = useState<Impact | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/users/me/impact?locale=${encodeURIComponent(locale)}`, { cache: "no-store", signal: controller.signal })
      .then(async (r) => { if (!r.ok) throw new Error(); setData(await r.json()); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [locale]);
  const fmt = locale === "ar" ? "ar-u-nu-latn" : locale;
  const day = (iso: string) => new Intl.DateTimeFormat(fmt, { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
  const card = { display: "grid", gap: 10, padding: 18, borderRadius: 18, border: "1px solid var(--line)", background: "#fff" } as const;
  const h = { margin: 0, fontSize: 17, fontWeight: 800 } as const;

  if (failed) return <p role="alert">{t("failed")}</p>;
  if (!data) return <p role="status" aria-busy="true">{t("loading")}</p>;
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <section style={card} aria-labelledby="impact-projects">
        <h3 id="impact-projects" style={h}>{t("projectsTitle")}</h3>
        {data.projects.length ? (
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 220px), 1fr))", gap: 10 }}>
            {data.projects.map((p) => (
              <li key={p.href + p.title}>
                <a href={p.href} style={{ display: "grid", gap: 6, padding: 10, borderRadius: 14, border: "1px solid var(--line)", color: "inherit", textDecoration: "none", height: "100%", boxSizing: "border-box" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.image ? <img src={p.image} alt="" loading="lazy" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 10 }} /> : null}
                  <b style={{ fontSize: 14.5, lineHeight: 1.5 }}>{p.title}</b>
                  <span style={{ fontSize: 12.5, color: "var(--muted)" }}>{t("times", { n: p.times })} · {t("lastOn", { date: day(p.lastAt) })}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : <p style={{ margin: 0, color: "var(--muted)" }}>{t("noProjects")}</p>}
      </section>
      <section style={card} aria-labelledby="impact-spent">
        <h3 id="impact-spent" style={h}>{t("spentTitle")}</h3>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.9 }}>{t("spentBody")}</p>
      </section>
      {data.news.length ? (
        <section style={card} aria-labelledby="impact-news">
          <h3 id="impact-news" style={h}>{t("newsTitle")}</h3>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 10 }}>
            {data.news.map((n) => (
              <li key={n.href}><a href={n.href} style={{ display: "grid", gap: 4, color: "inherit", textDecoration: "none" }}><b style={{ fontSize: 14.5 }}>{n.title}</b><span style={{ fontSize: 12.5, color: "var(--muted)" }}>{day(n.createdAt)}</span></a></li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
