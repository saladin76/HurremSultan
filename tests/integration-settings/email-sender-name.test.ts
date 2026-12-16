import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { siteEmailSenderName } from "../../lib/site-config";

const src = fs.readFileSync("lib/communication/providers/email/client.ts", "utf8");
const start = src.indexOf("export function institutionSenderName"), end = src.indexOf("export type EmailSendResult");
const js = ts.transpileModule(src.slice(start, end).replace("export function", "function") + "\nmodule.exports = { institutionSenderName };", { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const mod: { exports: { institutionSenderName: (l: string | null | undefined) => string | null } } = { exports: {} as never };
vm.runInNewContext(js, { module: mod, siteEmailSenderName });
const name = mod.exports.institutionSenderName;

test("the sender is the institution's name (lib/site-config.ts) in the message's language", () => {
  for (const locale of ["ar", "tr", "en", "fr", "de", "ur"]) assert.equal(name(locale), siteEmailSenderName(locale));
  assert.equal(name("tr-TR"), siteEmailSenderName("tr"));
  assert.equal(name("it"), siteEmailSenderName("en"), "languages without their own name: English form");
});

test("no language keeps the configured sender; an explicit sender name always wins", () => {
  assert.equal(name(null), null);
  assert.equal(name(""), null);
  assert.match(src, /senderName: input\.senderName\?\.trim\(\) \|\| \(input\.purpose === "MARKETING" \? null : institutionSenderName\(input\.locale\)\),/, "marketing keeps the configured sender");
});
