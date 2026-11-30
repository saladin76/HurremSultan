import { getTemplate } from "@/emails/templates";
import { renderEmail } from "@/emails/render";

/** GET /api/emails/receipt?الاسم=مريم — raw HTML of one template, for previews and the mail worker. */
export async function GET(req: Request, { params }: { params: Promise<{ key: string }> }) {
  const t = getTemplate((await params).key);
  if (!t) return new Response("Not found", { status: 404 });
  const url = new URL(req.url);
  const vars = Object.fromEntries(url.searchParams.entries());
  return new Response(renderEmail(t, vars, { baseUrl: url.origin }), { headers: { "content-type": "text/html; charset=utf-8" } });
}
