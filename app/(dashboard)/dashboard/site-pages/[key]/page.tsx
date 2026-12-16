"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight, Loader2, RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { readDashboardJson } from "@/lib/dashboard/read-json";
import { dashDir, dt, dtMaybe } from "@/lib/dashboard/i18n";
import { useDashboardUnsavedChanges } from "@/hooks/useDashboardUnsavedChanges";
import { LOCALE_LABELS, SUPPORTED_LOCALES, localeDirection, type SupportedLocale } from "@/lib/locales";
import { slugFor } from "@/lib/minbar/routes";
import { SITE_PAGE_GROUP_LABELS, SITE_PAGE_IMAGE_LABELS, sitePageDefinition, sitePagePreviewPath } from "@/lib/site-pages/registry";
import { flattenTree, treeFromLeaves, type MessageLeaf, type MessageTree } from "@/lib/site-pages/tree";
import { ImageUploadField } from "../../_components/ImageUploadField";

type ServerDocument = {
  key: string;
  content: { text: Partial<Record<string, MessageTree>>; images: Record<string, string> };
  revision: string | null;
  defaults: Record<string, MessageLeaf[]>;
  imageDefaults: Record<string, string>;
};
/** Edited state: per locale, dotted path → the admin's text ("" = the default). */
type Draft = { text: Record<string, Record<string, string>>; images: Record<string, string> };

function draftFrom(document: ServerDocument): Draft {
  const text: Draft["text"] = {};
  for (const locale of SUPPORTED_LOCALES) {
    text[locale] = Object.fromEntries(flattenTree(document.content.text[locale]).map((leaf) => [leaf.path, leaf.value]));
  }
  return { text, images: { ...document.content.images } };
}

function contentFrom(draft: Draft) {
  const text: Record<string, MessageTree> = {};
  for (const [locale, values] of Object.entries(draft.text)) {
    const leaves = Object.entries(values).filter(([, value]) => value.trim()).map(([path, value]) => ({ path, value }));
    if (leaves.length) text[locale] = treeFromLeaves(leaves);
  }
  const images = Object.fromEntries(Object.entries(draft.images).filter(([, url]) => url));
  return { text, images };
}

/** Dashboard → محتوى صفحات الموقع → one page: its strings in every language and its images. */
export default function SitePageEditor() {
  const key = String(useParams<{ key: string }>().key ?? "");
  const page = sitePageDefinition(key);
  const endpoint = `/api/admin/site-pages/${encodeURIComponent(key)}`;
  const [document, setDocument] = useState<ServerDocument | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [locale, setLocale] = useState<SupportedLocale>("ar");
  const [error, setError] = useState(""), [problemPath, setProblemPath] = useState("");
  const [saved, setSaved] = useState(false), [saving, setSaving] = useState(false), [uploading, setUploading] = useState(false), [attempt, setAttempt] = useState(0);
  const request = useRef<AbortController | null>(null);
  const baseline = useMemo(() => (document ? JSON.stringify(contentFrom(draftFrom(document))) : ""), [document]);
  const dirty = Boolean(document && draft && JSON.stringify(contentFrom(draft)) !== baseline);
  useDashboardUnsavedChanges(dirty);

  useEffect(() => {
    const controller = new AbortController(); request.current = controller;
    setDocument(null); setDraft(null); setError("");
    void readDashboardJson<ServerDocument>(endpoint, controller.signal)
      .then((data) => { if (!controller.signal.aborted) { setDocument(data); setDraft(draftFrom(data)); } })
      .catch((e) => { if (!controller.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر تحميل محتوى الصفحة")); });
    return () => controller.abort();
  }, [endpoint, attempt]);
  useEffect(() => { if (!saved) return; const timer = setTimeout(() => setSaved(false), 6500); return () => clearTimeout(timer); }, [saved]);

  const leaves = useMemo(() => document?.defaults[locale] ?? [], [document, locale]);
  const arabic = useMemo(() => new Map((document?.defaults.ar ?? []).map((leaf) => [leaf.path, leaf.value])), [document]);
  const groups = useMemo(() => {
    const out = new Map<string, MessageLeaf[]>();
    for (const leaf of leaves) {
      const group = leaf.path.includes(".") ? leaf.path.split(".")[0] : "";
      out.set(group, [...(out.get(group) ?? []), leaf]);
    }
    return [...out.entries()];
  }, [leaves]);
  const changedIn = (l: string) => Object.values(draft?.text[l] ?? {}).filter((v) => v.trim()).length;

  const setText = (path: string, value: string) =>
    setDraft((previous) => previous ? { ...previous, text: { ...previous.text, [locale]: { ...previous.text[locale], [path]: value } } } : previous);

  function reload() {
    if (dirty && !window.confirm(dt("إعادة التحميل ستستبدل التغييرات غير المحفوظة. هل تريد المتابعة؟"))) return;
    setSaved(false); setAttempt((value) => value + 1);
  }

  async function save() {
    if (!draft || !document || saving) return;
    setSaving(true); setError(""); setProblemPath(""); setSaved(false);
    try {
      const response = await fetch(endpoint, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: contentFrom(draft), revision: document.revision }),
        signal: AbortSignal.any([request.current!.signal, AbortSignal.timeout(20_000)]),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.revision) {
        if (result?.locale && (SUPPORTED_LOCALES as readonly string[]).includes(result.locale)) setLocale(result.locale);
        if (result?.path) setProblemPath(result.path);
        throw new Error(result?.error || dt("تعذر حفظ محتوى الصفحة"));
      }
      const verified = await readDashboardJson<ServerDocument>(endpoint, request.current!.signal);
      if (verified.revision !== result.revision) throw new Error(dt("تغيّر المحتوى لدى مسؤول آخر. أعد تحميله قبل الحفظ."));
      setDocument(verified); setDraft(draftFrom(verified)); setSaved(true);
    } catch (e) {
      if (!request.current?.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر حفظ محتوى الصفحة"));
    } finally { setSaving(false); }
  }

  if (!page) return <p className="p-8 text-center" dir={dashDir()}>{dt("الصفحة غير موجودة")}</p>;
  const field = "w-full rounded-lg border p-2.5 text-sm";
  const dir = localeDirection(locale);

  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-10" dir={dashDir()}>
      <header className="sticky top-20 z-10 space-y-3 rounded-xl border bg-white/95 p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/dashboard/site-pages" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:underline"><ArrowRight className="h-3 w-3 ltr:rotate-180" />{dt("محتوى صفحات الموقع")}</Link>
            <h1 className="text-xl font-bold">{dt(page.title)}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={sitePagePreviewPath(page, locale, slugFor)} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-md border px-4 text-sm font-medium hover:bg-slate-50">{dt("معاينة الصفحة")}</a>
            <Button type="button" disabled={!dirty || saving || uploading} onClick={() => void save()}>
              {saving ? <Loader2 className="me-2 h-4 w-4 animate-spin" /> : <Save className="me-2 h-4 w-4" />}
              {saving ? dt("جار الحفظ…") : dt("حفظ التغييرات")}
            </Button>
          </div>
        </div>
        <div role="tablist" aria-label={dt("اللغة")} className="flex flex-wrap gap-1.5">
          {SUPPORTED_LOCALES.map((l) => (
            <button key={l} type="button" role="tab" aria-selected={l === locale} onClick={() => setLocale(l)}
              className={l === locale ? "rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white" : "rounded-full border px-3 py-1 text-xs text-slate-600"}>
              {LOCALE_LABELS[l]}{changedIn(l) ? ` · ${changedIn(l)}` : ""}
            </button>
          ))}
        </div>
      </header>

      {error ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}{problemPath ? <span dir="ltr" className="ms-2 font-mono text-xs">({problemPath})</span> : null}
          {!document ? <Button type="button" variant="outline" className="ms-3" onClick={reload}>{dt("إعادة المحاولة")}</Button> : null}
        </div>
      ) : null}
      {saved && !dirty ? <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{dt("تم الحفظ والتحقق من النسخة المحفوظة")}</p> : null}
      {!document && !error ? <p role="status" className="p-8 text-center">{dt("جارٍ التحميل…")}</p> : null}

      {document && draft ? (
        <fieldset disabled={saving} className="space-y-5">
          <p className="text-sm text-slate-500">{dt("اترك الحقل فارغًا ليبقى نص التصميم الظاهر داخله. احتفظ بما بين الأقواس {…} كما هو: يُستبدل بقيمة حقيقية عند العرض.")}</p>
          {Object.keys(document.imageDefaults).length ? (
            <Card className="space-y-4 p-5">
              <h2 className="text-lg font-bold">{dt("الصور")}</h2>
              <p className="text-sm text-slate-500">{dt("الصور مشتركة بين كل اللغات.")}</p>
              <div className="grid gap-5 sm:grid-cols-2">
                {Object.entries(document.imageDefaults).map(([slot, fallback]) => (
                  <div key={slot} className="space-y-2">
                    <ImageUploadField label={dt(SITE_PAGE_IMAGE_LABELS[slot] ?? slot)} value={draft.images[slot] || fallback} previewClass="w-48 h-32"
                      onUploadingChange={setUploading}
                      onChange={(url) => setDraft((previous) => previous ? { ...previous, images: { ...previous.images, [slot]: url === fallback ? "" : url } } : previous)} />
                    {draft.images[slot] ? (
                      <Button type="button" size="sm" variant="ghost" onClick={() => setDraft((previous) => previous ? { ...previous, images: { ...previous.images, [slot]: "" } } : previous)}>
                        <RotateCcw className="me-1 h-3.5 w-3.5" />{dt("استعادة صورة التصميم")}
                      </Button>
                    ) : null}
                  </div>
                ))}
              </div>
            </Card>
          ) : null}
          {groups.map(([group, items]) => {
            const changed = items.filter((leaf) => draft.text[locale]?.[leaf.path]?.trim()).length;
            return (
              <Card key={group || "_"} className="p-0">
                <details open={items.some((leaf) => leaf.path === problemPath) || undefined} className="group">
                  <summary className="flex cursor-pointer items-center justify-between gap-3 p-4">
                    <span className="font-semibold">
                      {SITE_PAGE_GROUP_LABELS[group] ? <>{dt(SITE_PAGE_GROUP_LABELS[group])} <span className="text-xs font-normal text-slate-400" dir="ltr">{group}</span></> : <span dir="ltr">{group || dt("عام")}</span>}
                    </span>
                    <span className="text-xs text-slate-500">{changed ? dt("{0} معدّل", [changed]) : null} · {items.length}</span>
                  </summary>
                  <div className="space-y-4 border-t p-4">
                    {items.map((leaf) => {
                      const value = draft.text[locale]?.[leaf.path] ?? "";
                      const long = leaf.value.length > 90;
                      const inputProps = {
                        id: leaf.path, dir, value, placeholder: leaf.value, maxLength: 4000,
                        className: `${field} ${leaf.path === problemPath ? "border-red-500" : ""} ${value.trim() ? "bg-amber-50" : ""}`,
                        onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setText(leaf.path, event.target.value),
                      };
                      return (
                        <div key={leaf.path} className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <label htmlFor={leaf.path} className="text-xs text-slate-500" dir="ltr">{leaf.path}</label>
                            {value ? <button type="button" className="text-xs text-slate-500 hover:underline" onClick={() => setText(leaf.path, "")}>{dt("استعادة نص التصميم")}</button> : null}
                          </div>
                          {locale !== "ar" && arabic.get(leaf.path) ? <p className="text-xs text-slate-400" dir="rtl">{arabic.get(leaf.path)}</p> : null}
                          {long ? <textarea rows={3} {...inputProps} /> : <input {...inputProps} />}
                        </div>
                      );
                    })}
                  </div>
                </details>
              </Card>
            );
          })}
        </fieldset>
      ) : null}
    </div>
  );
}
