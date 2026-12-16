import test from "node:test";
import assert from "node:assert/strict";
import { projectShortcode, projectShortcodesIn, MAX_ARTICLE_PROJECT_EMBEDS } from "../../lib/blog/project-embeds";

test("a paragraph that is only a project shortcode embeds that project (checklist 91)", () => {
  assert.equal(projectShortcode("[project yemen-relief]"), "yemen-relief");
  assert.equal(projectShortcode('  [project slug="Yemen-Relief"] '), "yemen-relief");
  assert.equal(projectShortcode("[مشروع solar-well-6]"), "solar-well-6");
  assert.equal(projectShortcode("[proje su-kuyusu]"), "su-kuyusu");
  assert.equal(projectShortcode("[project %D8%BA%D8%B2%D8%A9]"), "غزة");
});

test("a shortcode inside a sentence, or a malformed one, stays text", () => {
  assert.equal(projectShortcode("Give now: [project yemen-relief]"), null);
  assert.equal(projectShortcode("[project]"), null);
  assert.equal(projectShortcode("[projects yemen-relief]"), null);
  assert.equal(projectShortcode("[project a b]"), null);
});

test("shortcodes are read from Tiptap, HTML and plain bodies, once each, at most six", () => {
  const tiptap = JSON.stringify({
    type: "doc",
    content: [
      { type: "paragraph", content: [{ type: "text", text: "Intro." }] },
      { type: "paragraph", content: [{ type: "text", text: "[project yemen-relief]" }] },
      { type: "paragraph", content: [{ type: "text", text: "[project yemen-relief]" }] },
    ],
  });
  assert.deepEqual(projectShortcodesIn(tiptap), ["yemen-relief"]);
  assert.deepEqual(projectShortcodesIn("<p>Text</p><p>[project gaza-food]</p>"), ["gaza-food"]);
  const many = Array.from({ length: 9 }, (_, i) => `[project p${i}]`).join("\n\n");
  assert.equal(projectShortcodesIn(many).length, MAX_ARTICLE_PROJECT_EMBEDS);
  assert.deepEqual(projectShortcodesIn(null), []);
});
