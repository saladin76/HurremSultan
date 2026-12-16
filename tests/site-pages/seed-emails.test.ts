import test from "node:test";
import assert from "node:assert/strict";
import { EMAIL_SEED_DEFS, EMAIL_SEED_LOCALES, emailDocument, emailSubject } from "../../prisma/seed-emails";
import { withEmailDirection } from "../../lib/templates/render";

type Block = { type: string; data: { props: Record<string, unknown> } };

test("every seeded email exists in all 8 languages with no leftover placeholders (checklist 121–123)", () => {
  for (const def of EMAIL_SEED_DEFS) {
    for (const l of EMAIL_SEED_LOCALES) {
      const subject = emailSubject(def, l);
      assert.ok(subject.length > 0, `${def.key}/${l} subject`);
      assert.ok(!subject.includes("{{site}}"), `${def.key}/${l} subject still has {{site}}`);
      const doc = JSON.stringify(emailDocument(def, l));
      assert.ok(!doc.includes("{{site}}"), `${def.key}/${l} body still has {{site}}`);
      assert.ok(!/«[^»]+»/.test(doc), `${def.key}/${l} keeps a design-board «field»`);
    }
  }
});

test("donor-typed values never go into raw HTML blocks, where they would not be escaped", () => {
  for (const def of EMAIL_SEED_DEFS) {
    for (const l of EMAIL_SEED_LOCALES) {
      const doc = emailDocument(def, l) as unknown as Record<string, Block>;
      for (const [id, block] of Object.entries(doc)) {
        if (block.type !== "Html") continue;
        assert.ok(!String(block.data.props.contents).includes("{{user."), `${def.key}/${l}/${id}`);
      }
    }
  }
});

test("no seeded email promises a report per project (checklist: report promises are wrong)", () => {
  const all = JSON.stringify(EMAIL_SEED_DEFS);
  assert.ok(!/تقرير|report|rapport|rapor|laporan|relatório|informe|Bericht/i.test(all));
});

test("rendered builder emails carry the language's direction", () => {
  const html = "<!DOCTYPE html><html><head></head><body style=\"x\"><div>نص</div></body></html>";
  assert.match(withEmailDirection(html, "ar"), /<html dir="rtl" lang="ar">/);
  assert.match(withEmailDirection(html, "ar"), /<body dir="rtl" style="x">/);
  assert.match(withEmailDirection(html, "en"), /<html dir="ltr" lang="en">/);
  assert.equal(withEmailDirection("<html dir=\"ltr\"><body dir=\"ltr\">", "ar"), "<html lang=\"ar\" dir=\"ltr\"><body dir=\"ltr\">");
  assert.equal(withEmailDirection(html, "xx"), html);
});
