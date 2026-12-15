"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUp, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { readDashboardJson } from "@/lib/dashboard/read-json";
import { dashDir, dt, dtMaybe } from "@/lib/dashboard/i18n";
import { useDashboardUnsavedChanges } from "@/hooks/useDashboardUnsavedChanges";
import { LOCALE_LABELS, SUPPORTED_LOCALES, localeDirection, type SupportedLocale } from "@/lib/locales";
import { SECTOR_CATEGORIES_MAX, SECTORS_MAX, type Sector } from "@/lib/site-pages/sectors";
import { ImageUploadField } from "../../_components/ImageUploadField";

type ServerDocument = { sectors: Sector[]; revision: string | null };
type CategoryOption = { id: string; name: string };
const endpoint = "/api/admin/site-sectors";

function newSector(): Sector {
  return { id: `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, title: {}, text: {}, image: "", categoryIds: [], published: false };
}

/**
 * Dashboard → محتوى صفحات الموقع → قطاعات عملنا (checklist item 119). Each sector groups
 * causes (categories) under a title and a short text; the public page `/our-sectors` lists
 * the published ones in this order and does not exist while none is published.
 */
export default function SectorsEditor() {
  const [document, setDocument] = useState<ServerDocument | null>(null);
  const [draft, setDraft] = useState<Sector[] | null>(null);
  const [locale, setLocale] = useState<SupportedLocale>("ar");
  const [error, setError] = useState(""), [problemPath, setProblemPath] = useState("");
  const [saved, setSaved] = useState(false), [saving, setSaving] = useState(false), [uploading, setUploading] = useState(0), [attempt, setAttempt] = useState(0);
  const [categories, setCategories] = useState<CategoryOption[] | null>(null);
  const request = useRef<AbortController | null>(null);
  const dirty = Boolean(document && draft && JSON.stringify(document.sectors) !== JSON.stringify(draft));
  useDashboardUnsavedChanges(dirty);

  useEffect(() => {
    const controller = new AbortController(); request.current = controller;
    setDocument(null); setDraft(null); setError("");
    void readDashboardJson<ServerDocument>(endpoint, controller.signal)
      .then((data) => { if (!controller.signal.aborted) { setDocument(data); setDraft(structuredClone(data.sectors)); } })
      .catch((e) => { if (!controller.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر تحميل القطاعات")); });
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/categories?locale=ar&limit=200", { signal: controller.signal })
      .then((r) => r.json())
      .then((json) => {
        const items: unknown[] = Array.isArray(json?.items) ? json.items : Array.isArray(json) ? json : [];
        setCategories(items.flatMap((c) => (c && typeof c === "object" && "id" in c && "name" in c ? [{ id: String(c.id), name: String(c.name) }] : [])));
      })
      .catch(() => { if (!controller.signal.aborted) setCategories([]); });
    return () => controller.abort();
  }, []);
  useEffect(() => { if (!saved) return; const timer = setTimeout(() => setSaved(false), 6500); return () => clearTimeout(timer); }, [saved]);

  const update = (index: number, patch: Partial<Sector>) =>
    setDraft((list) => list ? list.map((m, i) => (i === index ? { ...m, ...patch } : m)) : list);
  const move = (index: number, by: number) => setDraft((list) => {
    if (!list) return list;
    const next = [...list], to = index + by;
    if (to < 0 || to >= next.length) return list;
    [next[index], next[to]] = [next[to], next[index]];
    return next;
  });

  async function save() {
    if (!draft || !document || saving) return;
    setSaving(true); setError(""); setProblemPath(""); setSaved(false);
    try {
      const response = await fetch(endpoint, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sectors: draft, revision: document.revision }),
        signal: AbortSignal.any([request.current!.signal, AbortSignal.timeout(20_000)]),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.revision) { if (result?.path) setProblemPath(String(result.path).split(".")[0]); throw new Error(result?.error || dt("تعذر حفظ القطاعات")); }
      const verified = await readDashboardJson<ServerDocument>(endpoint, request.current!.signal);
      if (verified.revision !== result.revision) throw new Error(dt("تغيّرت البيانات لدى مسؤول آخر. أعد تحميلها قبل الحفظ."));
      setDocument(verified); setDraft(structuredClone(verified.sectors)); setSaved(true);
    } catch (e) {
      if (!request.current?.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر حفظ القطاعات"));
    } finally { setSaving(false); }
  }

  const field = "w-full rounded-lg border p-2.5 text-sm";
  const dir = localeDirection(locale);

  return (
    <div className="mx-auto max-w-4xl space-y-5 pb-10" dir={dashDir()}>
      <header className="sticky top-20 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white/95 p-4 shadow-sm">
        <div>
          <Link href="/dashboard/site-pages" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:underline"><ArrowRight className="h-3 w-3 ltr:rotate-180" />{dt("محتوى صفحات الموقع")}</Link>
          <h1 className="text-xl font-bold">{dt("قطاعات عملنا")}</h1>
          <p className="mt-1 text-sm text-slate-500">{dt("تظهر صفحة «قطاعات عملنا» ورابطها عند نشر قطاع واحد على الأقل فيه تصنيف.")}</p>
        </div>
        <Button type="button" disabled={!dirty || saving || uploading > 0} onClick={() => void save()}>
          {saving ? <Loader2 className="me-2 h-4 w-4 animate-spin" /> : <Save className="me-2 h-4 w-4" />}
          {saving ? dt("جار الحفظ…") : dt("حفظ التغييرات")}
        </Button>
      </header>

      {error ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}
          {!document ? <Button type="button" variant="outline" className="ms-3" onClick={() => setAttempt((v) => v + 1)}>{dt("إعادة المحاولة")}</Button> : null}
        </div>
      ) : null}
      {saved && !dirty ? <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{dt("تم الحفظ والتحقق من النسخة المحفوظة")}</p> : null}
      {!document && !error ? <p role="status" className="p-8 text-center">{dt("جارٍ التحميل…")}</p> : null}

      {document && draft ? (
        <fieldset disabled={saving} className="space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label={dt("لغة العنوان والنص")}>
            {SUPPORTED_LOCALES.map((l) => (
              <Button key={l} type="button" size="sm" variant={l === locale ? "default" : "outline"} onClick={() => setLocale(l)}>{LOCALE_LABELS[l]}</Button>
            ))}
          </div>

          {draft.length === 0 ? <Card className="p-8 text-center text-sm text-slate-500">{dt("لا توجد قطاعات بعد. الصفحة غير منشورة.")}</Card> : null}

          {draft.map((m, index) => (
            <Card key={m.id} className={`space-y-4 p-5 ${problemPath === String(index) ? "border-red-500" : ""}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2 text-sm font-semibold">
                    <input type="checkbox" checked={m.published} onChange={(e) => update(index, { published: e.target.checked })} />
                    {dt("منشور في الموقع")}
                  </label>
                </div>
                <div className="flex gap-1">
                  <Button type="button" size="sm" variant="ghost" aria-label={dt("تحريك للأعلى")} disabled={index === 0} onClick={() => move(index, -1)}><ArrowUp className="h-4 w-4" /></Button>
                  <Button type="button" size="sm" variant="ghost" aria-label={dt("تحريك للأسفل")} disabled={index === draft.length - 1} onClick={() => move(index, 1)}><ArrowDown className="h-4 w-4" /></Button>
                  <Button type="button" size="sm" variant="ghost" aria-label={dt("حذف")} onClick={() => setDraft((list) => list ? list.filter((_, i) => i !== index) : list)}><Trash2 className="h-4 w-4 text-red-600" /></Button>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-[auto_1fr]">
                <ImageUploadField
                  label={dt("الصورة (اختيارية)")}
                  value={m.image}
                  previewClass="w-40 h-28"
                  onChange={(url) => update(index, { image: url })}
                  onUploadingChange={(busy) => setUploading((n) => Math.max(0, n + (busy ? 1 : -1)))}
                />
                <div className="space-y-3">
                  <label className="block space-y-1 text-sm">
                    <span>{dt("عنوان القطاع")} · {LOCALE_LABELS[locale]}</span>
                    <input dir={dir} className={field} maxLength={80} value={m.title[locale] ?? ""} placeholder={locale !== "ar" ? m.title.ar ?? "" : dt("مثال: التعليم")}
                      onChange={(e) => update(index, { title: { ...m.title, [locale]: e.target.value } })} />
                  </label>
                  <label className="block space-y-1 text-sm">
                    <span>{dt("نص قصير")} · {LOCALE_LABELS[locale]}</span>
                    <textarea dir={dir} rows={3} className={field} maxLength={400} value={m.text[locale] ?? ""} placeholder={locale !== "ar" ? m.text.ar ?? "" : ""}
                      onChange={(e) => update(index, { text: { ...m.text, [locale]: e.target.value } })} />
                  </label>
                  <fieldset className="space-y-2 text-sm">
                    <legend className="mb-1">{dt("التصنيفات في هذا القطاع")}</legend>
                    {categories === null ? <p className="text-slate-500">{dt("جارٍ التحميل…")}</p> : (
                      <div className="flex flex-wrap gap-2">
                        {categories.map((c) => {
                          const on = m.categoryIds.includes(c.id);
                          return (
                            <label key={c.id} className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 ${on ? "border-slate-900 bg-slate-900 text-white" : ""}`}>
                              <input type="checkbox" className="sr-only" checked={on} disabled={!on && m.categoryIds.length >= SECTOR_CATEGORIES_MAX}
                                onChange={() => update(index, { categoryIds: on ? m.categoryIds.filter((id) => id !== c.id) : [...m.categoryIds, c.id] })} />
                              {c.name}
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </fieldset>
                </div>
              </div>
            </Card>
          ))}

          <Button type="button" variant="outline" disabled={draft.length >= SECTORS_MAX} onClick={() => setDraft((list) => list ? [...list, newSector()] : list)}>
            <Plus className="me-2 h-4 w-4" />{dt("إضافة قطاع")}
          </Button>
        </fieldset>
      ) : null}
    </div>
  );
}
