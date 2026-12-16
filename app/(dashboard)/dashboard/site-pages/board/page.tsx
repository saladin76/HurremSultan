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
import { BOARD_MAX, type BoardGroup, type BoardMember } from "@/lib/site-pages/board";
import { ImageUploadField } from "../../_components/ImageUploadField";

type ServerDocument = { members: BoardMember[]; revision: string | null };
const endpoint = "/api/admin/site-board";

function newMember(group: BoardGroup): BoardMember {
  return { id: `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, group, name: {}, photo: "", role: {}, bio: {}, published: false };
}

/**
 * Dashboard → محتوى صفحات الموقع → مجلس الأمناء والإدارة التنفيذية (checklist item 113).
 * The public page lists the published members of each group in this order and says the
 * names are coming while none is published: placeholder names are never shown. Name,
 * role and bio are per language; an empty language shows the Arabic.
 */
export default function BoardEditor() {
  const [document, setDocument] = useState<ServerDocument | null>(null);
  const [draft, setDraft] = useState<BoardMember[] | null>(null);
  const [locale, setLocale] = useState<SupportedLocale>("ar");
  const [error, setError] = useState(""), [problemPath, setProblemPath] = useState("");
  const [saved, setSaved] = useState(false), [saving, setSaving] = useState(false), [uploading, setUploading] = useState(0), [attempt, setAttempt] = useState(0);
  const request = useRef<AbortController | null>(null);
  const dirty = Boolean(document && draft && JSON.stringify(document.members) !== JSON.stringify(draft));
  useDashboardUnsavedChanges(dirty);

  useEffect(() => {
    const controller = new AbortController(); request.current = controller;
    setDocument(null); setDraft(null); setError("");
    void readDashboardJson<ServerDocument>(endpoint, controller.signal)
      .then((data) => { if (!controller.signal.aborted) { setDocument(data); setDraft(structuredClone(data.members)); } })
      .catch((e) => { if (!controller.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر تحميل أعضاء مجلس الأمناء")); });
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => { if (!saved) return; const timer = setTimeout(() => setSaved(false), 6500); return () => clearTimeout(timer); }, [saved]);

  const update = (index: number, patch: Partial<BoardMember>) =>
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
        body: JSON.stringify({ members: draft, revision: document.revision }),
        signal: AbortSignal.any([request.current!.signal, AbortSignal.timeout(20_000)]),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.revision) { if (result?.path) setProblemPath(String(result.path).split(".")[0]); throw new Error(result?.error || dt("تعذر حفظ أعضاء مجلس الأمناء")); }
      const verified = await readDashboardJson<ServerDocument>(endpoint, request.current!.signal);
      if (verified.revision !== result.revision) throw new Error(dt("تغيّرت البيانات لدى مسؤول آخر. أعد تحميلها قبل الحفظ."));
      setDocument(verified); setDraft(structuredClone(verified.members)); setSaved(true);
    } catch (e) {
      if (!request.current?.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر حفظ أعضاء مجلس الأمناء"));
    } finally { setSaving(false); }
  }

  const field = "w-full rounded-lg border p-2.5 text-sm";
  const dir = localeDirection(locale);
  const groupLabel = (group: BoardGroup) => group === "board" ? dt("مجلس الأمناء") : dt("الإدارة التنفيذية");

  return (
    <div className="mx-auto max-w-4xl space-y-5 pb-10" dir={dashDir()}>
      <header className="sticky top-20 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white/95 p-4 shadow-sm">
        <div>
          <Link href="/dashboard/site-pages" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:underline"><ArrowRight className="h-3 w-3 ltr:rotate-180" />{dt("محتوى صفحات الموقع")}</Link>
          <h1 className="text-xl font-bold">{dt("مجلس الأمناء والإدارة التنفيذية")}</h1>
          <p className="mt-1 text-sm text-slate-500">{dt("تظهر في صفحة «الإدارة» الأسماء المنشورة فقط، بصورة واسم حقيقي.")}</p>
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
          <div className="flex flex-wrap gap-2" role="group" aria-label={dt("لغة الاسم والصفة والنبذة")}>
            {SUPPORTED_LOCALES.map((l) => (
              <Button key={l} type="button" size="sm" variant={l === locale ? "default" : "outline"} onClick={() => setLocale(l)}>{LOCALE_LABELS[l]}</Button>
            ))}
          </div>

          {draft.length === 0 ? <Card className="p-8 text-center text-sm text-slate-500">{dt("لا يوجد أعضاء بعد. تعرض الصفحة أن الأسماء تُنشر قريبًا.")}</Card> : null}

          {draft.map((m, index) => (
            <Card key={m.id} className={`space-y-4 p-5 ${problemPath === String(index) ? "border-red-500" : ""}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2 text-sm font-semibold">
                    <input type="checkbox" checked={m.published} onChange={(e) => update(index, { published: e.target.checked })} />
                    {dt("منشور في الموقع")}
                  </label>
                  <select className="rounded-lg border p-1.5 text-sm" aria-label={dt("المجموعة")} value={m.group} onChange={(e) => update(index, { group: e.target.value as BoardGroup })}>
                    <option value="board">{groupLabel("board")}</option>
                    <option value="executive">{groupLabel("executive")}</option>
                  </select>
                </div>
                <div className="flex gap-1">
                  <Button type="button" size="sm" variant="ghost" aria-label={dt("تحريك للأعلى")} disabled={index === 0} onClick={() => move(index, -1)}><ArrowUp className="h-4 w-4" /></Button>
                  <Button type="button" size="sm" variant="ghost" aria-label={dt("تحريك للأسفل")} disabled={index === draft.length - 1} onClick={() => move(index, 1)}><ArrowDown className="h-4 w-4" /></Button>
                  <Button type="button" size="sm" variant="ghost" aria-label={dt("حذف")} onClick={() => setDraft((list) => list ? list.filter((_, i) => i !== index) : list)}><Trash2 className="h-4 w-4 text-red-600" /></Button>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-[auto_1fr]">
                <ImageUploadField
                  label={dt("الصورة")}
                  value={m.photo}
                  previewClass="w-32 h-32"
                  onChange={(url) => update(index, { photo: url })}
                  onUploadingChange={(busy) => setUploading((n) => Math.max(0, n + (busy ? 1 : -1)))}
                />
                <div className="space-y-3">
                  <label className="block space-y-1 text-sm">
                    <span>{dt("الاسم الحقيقي")} · {LOCALE_LABELS[locale]}</span>
                    <input dir={dir} className={field} maxLength={80} value={m.name[locale] ?? ""} placeholder={locale !== "ar" ? m.name.ar ?? "" : ""}
                      onChange={(e) => update(index, { name: { ...m.name, [locale]: e.target.value } })} />
                  </label>
                  <label className="block space-y-1 text-sm">
                    <span>{dt("الصفة")} · {LOCALE_LABELS[locale]}</span>
                    <input dir={dir} className={field} maxLength={120} value={m.role[locale] ?? ""} placeholder={locale !== "ar" ? m.role.ar ?? "" : dt("مثال: رئيسة مجلس الأمناء")}
                      onChange={(e) => update(index, { role: { ...m.role, [locale]: e.target.value } })} />
                  </label>
                  <label className="block space-y-1 text-sm">
                    <span>{dt("نبذة (اختيارية)")} · {LOCALE_LABELS[locale]}</span>
                    <textarea dir={dir} rows={3} className={field} maxLength={600} value={m.bio[locale] ?? ""} placeholder={locale !== "ar" ? m.bio.ar ?? "" : ""}
                      onChange={(e) => update(index, { bio: { ...m.bio, [locale]: e.target.value } })} />
                  </label>
                </div>
              </div>
            </Card>
          ))}

          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" disabled={draft.length >= BOARD_MAX} onClick={() => setDraft((list) => list ? [...list, newMember("board")] : list)}>
              <Plus className="me-2 h-4 w-4" />{dt("إضافة عضو في مجلس الأمناء")}
            </Button>
            <Button type="button" variant="outline" disabled={draft.length >= BOARD_MAX} onClick={() => setDraft((list) => list ? [...list, newMember("executive")] : list)}>
              <Plus className="me-2 h-4 w-4" />{dt("إضافة عضو في الإدارة التنفيذية")}
            </Button>
          </div>
        </fieldset>
      ) : null}
    </div>
  );
}
