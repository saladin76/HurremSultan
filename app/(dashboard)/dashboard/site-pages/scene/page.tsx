"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { readDashboardJson } from "@/lib/dashboard/read-json";
import { dashDir, dt, dtMaybe } from "@/lib/dashboard/i18n";
import { useDashboardUnsavedChanges } from "@/hooks/useDashboardUnsavedChanges";
import { MOSQUE_STAGES, SCENE_AMOUNT_MAX, SCENE_CHILD_ITEMS, SCENE_VILLAGE_ITEMS, type GiveSceneSettings, type SceneItemId } from "@/lib/site-pages/give-scene";

type Campaign = { id: string; title: string; slug: string | null };
type ServerDocument = { scene: GiveSceneSettings; revision: string | null; campaigns: Campaign[] };
const endpoint = "/api/admin/site-scene";

const ITEM_LABELS: Record<SceneItemId, string> = {
  meal: "وجبة",
  clothes: "كسوة",
  bag: "حقيبة مدرسية",
  toy: "لعبة",
  well: "بئر ماء",
  solar: "طاقة شمسية",
  mosque: "مسجد (سعر المرحلة الواحدة)",
  mushaf: "مصحف",
};

/**
 * Dashboard → محتوى صفحات الموقع → «ابنِ عطاءك بيدك». Each item of the home scene is tied
 * to a project and an amount (USD); the visitor's picks go to the cart as one line per
 * item. An item without a project is left out of the scene; with none tied the section is
 * hidden (checklist items 63–67).
 */
export default function GiveSceneEditor() {
  const [document, setDocument] = useState<ServerDocument | null>(null);
  const [draft, setDraft] = useState<GiveSceneSettings | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false), [saving, setSaving] = useState(false), [attempt, setAttempt] = useState(0);
  const request = useRef<AbortController | null>(null);
  const dirty = Boolean(document && draft && JSON.stringify(document.scene) !== JSON.stringify(draft));
  useDashboardUnsavedChanges(dirty);

  useEffect(() => {
    const controller = new AbortController(); request.current = controller;
    setDocument(null); setDraft(null); setError("");
    void readDashboardJson<ServerDocument>(endpoint, controller.signal)
      .then((data) => { if (!controller.signal.aborted) { setDocument(data); setDraft(structuredClone(data.scene)); } })
      .catch((e) => { if (!controller.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر تحميل إعدادات المشهد")); });
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => { if (!saved) return; const timer = setTimeout(() => setSaved(false), 6500); return () => clearTimeout(timer); }, [saved]);

  const update = (id: SceneItemId, patch: Partial<GiveSceneSettings[SceneItemId]>) =>
    setDraft((scene) => (scene ? { ...scene, [id]: { ...scene[id], ...patch } } : scene));

  async function save() {
    if (!draft || !document || saving) return;
    setSaving(true); setError(""); setSaved(false);
    try {
      const response = await fetch(endpoint, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scene: draft, revision: document.revision }),
        signal: AbortSignal.any([request.current!.signal, AbortSignal.timeout(20_000)]),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.revision) throw new Error(result?.error || dt("تعذر حفظ المشهد"));
      const verified = await readDashboardJson<ServerDocument>(endpoint, request.current!.signal);
      if (verified.revision !== result.revision) throw new Error(dt("تغيّرت البيانات لدى مسؤول آخر. أعد تحميلها قبل الحفظ."));
      setDocument(verified); setDraft(structuredClone(verified.scene)); setSaved(true);
    } catch (e) {
      if (!request.current?.signal.aborted) setError(e instanceof Error ? dtMaybe(e.message) : dt("تعذر حفظ المشهد"));
    } finally { setSaving(false); }
  }

  const field = "w-full rounded-lg border p-2.5 text-sm";
  const group = (title: string, ids: readonly SceneItemId[]) => (
    <Card className="space-y-4 p-5">
      <h2 className="font-bold">{title}</h2>
      {ids.map((id) => {
        const item = draft![id];
        return (
          <div key={id} className="grid gap-3 border-t pt-4 first-of-type:border-t-0 first-of-type:pt-0 md:grid-cols-[10rem_1fr_9rem] md:items-end">
            <p className="text-sm font-semibold">{dt(ITEM_LABELS[id])}</p>
            <label className="block space-y-1 text-sm">
              <span>{dt("المشروع")}</span>
              <select className={field} value={item.campaignId} onChange={(e) => update(id, { campaignId: e.target.value })}>
                <option value="">{dt("— غير مرتبط (العنصر مخفي) —")}</option>
                {document!.campaigns.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                {item.campaignId && !document!.campaigns.some((c) => c.id === item.campaignId) ? <option value={item.campaignId}>{dt("مشروع غير نشط")}</option> : null}
              </select>
            </label>
            <label className="block space-y-1 text-sm">
              <span>{dt("المبلغ بالدولار")}</span>
              <input type="number" min={0} max={SCENE_AMOUNT_MAX} step={1} inputMode="numeric" className={field} dir="ltr"
                value={item.amount || ""} onChange={(e) => update(id, { amount: Math.max(0, Math.floor(Number(e.target.value) || 0)) })} />
            </label>
          </div>
        );
      })}
    </Card>
  );

  return (
    <div className="mx-auto max-w-4xl space-y-5 pb-10" dir={dashDir()}>
      <header className="sticky top-20 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white/95 p-4 shadow-sm">
        <div>
          <Link href="/dashboard/site-pages" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:underline"><ArrowRight className="h-3 w-3 ltr:rotate-180" />{dt("محتوى صفحات الموقع")}</Link>
          <h1 className="text-xl font-bold">{dt("ابنِ عطاءك بيدك")}</h1>
          <p className="mt-1 text-sm text-slate-500">{dt("اربط كل عنصر في المشهد بمشروع ومبلغ. العنصر غير المرتبط لا يظهر، ويختفي القسم إن لم يرتبط أي عنصر.")}</p>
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
        <fieldset disabled={saving} className="space-y-4">
          {group(dt("الطفل"), SCENE_CHILD_ITEMS)}
          {group(dt("القرية"), SCENE_VILLAGE_ITEMS)}
          <p className="text-xs text-slate-500">{dt("المسجد يُبنى على {0} مراحل؛ المبلغ هو سعر المرحلة الواحدة.", [MOSQUE_STAGES])}</p>
          <p className="text-xs text-slate-500">{dt("نصوص القسم تُعدّل من صفحة «الصفحة الرئيسية» ضمن محتوى صفحات الموقع.")}</p>
        </fieldset>
      ) : null}
    </div>
  );
}
