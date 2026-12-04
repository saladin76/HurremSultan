import "server-only";

import { listFaqs } from "./cms";

/**
 * Data the brand pages built from the approved design share (`components/site/**`).
 */

export interface SitePageFaq {
  q: string;
  a: string;
}

/**
 * The dashboard FAQs filed under one page (`/dashboard/faqs`, field "page" = the page's
 * slug, e.g. `waqf`, `qurbani`). General FAQs (no page) are not included: the brand
 * pages show only their own. An empty list means the page shows the design's default
 * questions from its messages.
 */
export async function faqsForPage(page: string, locale: string): Promise<SitePageFaq[]> {
  const rows = await listFaqs(locale).catch(() => []);
  return rows.filter((row) => row.page.trim() === page).map((row) => ({ q: row.question, a: row.answer }));
}
