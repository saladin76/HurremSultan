import type { ReactNode } from "react";

/** The narrow page frame of the reminder pages. Render it inside `SitePage`. */
export default function ReminderSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="site-container max-w-[720px] py-12 md:py-16">
      <h1 className="mb-6 font-display text-[clamp(26px,4vw,38px)] font-bold text-ink">{title}</h1>
      {children}
    </section>
  );
}
