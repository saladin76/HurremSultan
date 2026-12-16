"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { readDashboardJson } from "@/lib/dashboard/read-json";
import { dashDir, dt, dtMaybe } from "@/lib/dashboard/i18n";
import { useDashboardUnsavedChanges } from "@/hooks/useDashboardUnsavedChanges";
import type { SiteIdentity } from "@/lib/site-pages/identity";

type ServerDocument = { identity: SiteIdentity; revision: string | null; defaults: SiteIdentity };
type Group = keyof SiteIdentity;
const endpoint = "/api/admin/site-identity";

/** Field labels (Arabic, shown through `dt`); `ltr` fields hold numbers, emails and links. */
const FIELDS: { group: Group; title: string; fields: { key: string; label: string; ltr?: boolean; hint?: string; type?: "date" }[] }[] = [
  {
    group: "contact", title: "التواصل",
    fields: [
      { key: "email", label: "البريد الإلكتروني", ltr: true },
      { key: "phone", label: "الهاتف", ltr: true },
      { key: "whatsappDisplay", label: "واتساب كما يظهر للزوار", ltr: true },
      { key: "whatsapp", label: "رقم واتساب للرابط (أرقام فقط مع رمز الدولة)", ltr: true },
      { key: "address", label: "العنوان" },
    ],
  },
  {
    group: "social", title: "حسابات التواصل الاجتماعي",
    fields: [
      { key: "youtube", label: "يوتيوب", ltr: true },
      { key: "instagram", label: "إنستغرام", ltr: true },
      { key: "facebook", label: "فيسبوك", ltr: true },
      { key: "x", label: "إكس (تويتر)", ltr: true },
      { key: "telegram", label: "تيليغرام", ltr: true },
    ],
  },
  {
    group: "legal", title: "البيانات الرسمية",
    fields: [
      { key: "registryNumber", label: "رقم السجل المركزي", ltr: true },
      { key: "gazette", label: "الجريدة الرسمية (التاريخ · العدد)", ltr: true },
      { key: "taxNumber", label: "الرقم الضريبي", ltr: true },
      { key: "foundedYear", label: "سنة التأسيس (تظهر في شريط الثقة)", ltr: true },
    ],
  },
  { group: "media", title: "الوسائط", fields: [{ key: "aboutVideo", label: "فيديو صفحة «من نحن»", ltr: true }] },
  {
    group: "impact", title: "أثرنا بالأرقام (الصفحة الرئيسية)",
    fields: [
      { key: "beneficiaries", label: "عدد المستفيدين", ltr: true },
      { key: "wells", label: "عدد الآبار المحفورة", ltr: true },
      { key: "mosques", label: "عدد المساجد المبنية أو المرممة", ltr: true },
      { key: "countries", label: "عدد الدول (فارغ = عدد دول الخريطة)", ltr: true },
    ],
  },
  {
    group: "zakat", title: "أسعار النصاب (حاسبة الزكاة)",
    fields: [
      { key: "goldUsd", label: "سعر جرام الذهب عيار ٢٤ بالدولار", ltr: true },
      { key: "silverUsd", label: "سعر جرام الفضة بالدولار", ltr: true },
      { key: "pricedOn", label: "تاريخ السعر", ltr: true, type: "date" },
    ],
  },
];

/** Dashboard → محتوى صفحات الموقع → بيانات المؤسسة: contact, social, legal and media details. */
export default function SiteIdentityEditor() {
  const [document, setDocument] = useState<ServerDocument | null>(null);
  const [draft, setDraft] = useState<SiteIdentity | null>(null);
  const [error, setError] = useState(""), [problemPath, setProblemPath] = useState("");
  const [saved, setSaved] = useState(false), [saving, setSaving] = useState(false), [attempt, setAttempt] = useState(0);
  const request = useRef<AbortController | null>(null);
  const dirty = Boolean(document && draft && JSON.stringify(document.identity) !== JSON.stringify(draft));
  useDashboardUnsavedChanges(dirty);

  useEffect(() => {
    const controller = new AbortController(); request.current = controller;
    setDocument(null); setDraft(null); setError("");
    void readDashboardJson<ServerDocument>(endpoint, controller.signal)
      .then((data) => { if (!controller.signal.aborted) { setDocument(data); setDraft(structuredClone(data.identity)); } })
      .catch((e) => { if (!controller.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر تحميل بيانات المؤسسة")); });
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => { if (!saved) return; const timer = setTimeout(() => setSaved(false), 6500); return () => clearTimeout(timer); }, [saved]);

  const set = (group: Group, key: string, value: string) =>
    setDraft((previous) => previous ? { ...previous, [group]: { ...previous[group], [key]: value } } : previous);

  async function save() {
    if (!draft || !document || saving) return;
    setSaving(true); setError(""); setProblemPath(""); setSaved(false);
    try {
      const response = await fetch(endpoint, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identity: draft, revision: document.revision }),
        signal: AbortSignal.any([request.current!.signal, AbortSignal.timeout(20_000)]),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.revision) { if (result?.path) setProblemPath(result.path); throw new Error(result?.error || dt("تعذر حفظ بيانات المؤسسة")); }
      const verified = await readDashboardJson<ServerDocument>(endpoint, request.current!.signal);
      if (verified.revision !== result.revision) throw new Error(dt("تغيّرت البيانات لدى مسؤول آخر. أعد تحميلها قبل الحفظ."));
      setDocument(verified); setDraft(structuredClone(verified.identity)); setSaved(true);
    } catch (e) {
      if (!request.current?.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر حفظ بيانات المؤسسة"));
    } finally { setSaving(false); }
  }

  const field = "w-full rounded-lg border p-2.5 text-sm";
  return (
    <div className="mx-auto max-w-4xl space-y-5 pb-10" dir={dashDir()}>
      <header className="sticky top-20 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white/95 p-4 shadow-sm">
        <div>
          <Link href="/dashboard/site-pages" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:underline"><ArrowRight className="h-3 w-3 ltr:rotate-180" />{dt("محتوى صفحات الموقع")}</Link>
          <h1 className="text-xl font-bold">{dt("بيانات المؤسسة")}</h1>
          <p className="mt-1 text-sm text-slate-500">{dt("تظهر في صفحات التواصل ومن نحن والوقف والحسابات البنكية. اترك الحساب فارغًا لإخفائه.")}</p>
        </div>
        <Button type="button" disabled={!dirty || saving} onClick={() => void save()}>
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
        <fieldset disabled={saving} className="space-y-5">
          {FIELDS.map(({ group, title, fields }) => (
            <Card key={group} className="space-y-4 p-5">
              <h2 className="text-lg font-bold">{dt(title)}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {fields.map(({ key, label, ltr, type }) => {
                  const path = `${group}.${key}`;
                  return (
                    <label key={key} className="block space-y-1 text-sm">
                      <span>{dt(label)}</span>
                      <input type={type ?? "text"} dir={ltr ? "ltr" : "auto"} className={`${field} ${problemPath === path ? "border-red-500" : ""}`}
                        value={(draft[group] as Record<string, string>)[key] ?? ""}
                        placeholder={(document.defaults[group] as Record<string, string>)[key] ?? ""}
                        onChange={(event) => set(group, key, event.target.value)} />
                    </label>
                  );
                })}
              </div>
            </Card>
          ))}
        </fieldset>
      ) : null}
    </div>
  );
}
