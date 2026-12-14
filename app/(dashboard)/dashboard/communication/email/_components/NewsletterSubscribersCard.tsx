import { prisma } from "@/lib/prisma";
import { dt } from "@/lib/dashboard/i18n";

/** Footer-newsletter signups (double opt-in): counts and the CSV export of confirmed addresses. */
export async function NewsletterSubscribersCard({ canExport }: { canExport: boolean }) {
  const [confirmed, pending] = await Promise.all([
    prisma.newsletterSubscriber.count({ where: { status: "CONFIRMED" } }),
    prisma.newsletterSubscriber.count({ where: { status: "PENDING" } }),
  ]);
  return (
    <section className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-white p-5">
      <div>
        <h2 className="font-semibold">{dt("مشتركو النشرة البريدية")}</h2>
        <p className="mt-1 text-sm text-slate-600">
          {dt("مؤكَّدون")}: <b>{confirmed}</b> · {dt("بانتظار التأكيد")}: <b>{pending}</b>
        </p>
      </div>
      {canExport ? (
        // eslint-disable-next-line @next/next/no-html-link-for-pages -- a file download from an API route, not a page
        <a href="/api/admin/newsletter/export" className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-slate-50">
          {dt("تنزيل المؤكَّدين (CSV)")}
        </a>
      ) : null}
    </section>
  );
}
