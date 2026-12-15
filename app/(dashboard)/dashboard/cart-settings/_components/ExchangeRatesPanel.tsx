"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { dt, dtx } from "@/lib/dashboard/i18n";

type Row = {
  code: string;
  rate: number | null;
  kind: "base" | "pegged" | "floating" | "display";
  unavailable: "held" | "stale" | "missing" | null;
  held: { proposed: number; previous: number; at: string } | null;
};
type Data = { fetchedAt: string | null; staleAfterHours: number; currencies: Row[] };

const fmt = (n: number | null) => n == null ? "" : n.toLocaleString("en-US", { maximumFractionDigits: 4 });

/**
 * The rate table behind every converted price, with its safety rules
 * (lib/exchange/rate-guard.ts): pegged rates fixed, a floating rate that jumps
 * more than 10% held until accepted here, and a table older than 36 hours
 * hiding the floating currencies from visitors. Hidden for a team member
 * without the general-settings permission.
 */
export default function ExchangeRatesPanel() {
  const [data, setData] = useState<Data | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    try { setData((await axios.get<Data>("/api/admin/exchange-rates")).data); }
    catch (error) { if (axios.isAxiosError(error) && error.response?.status === 403) setForbidden(true); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  const accept = async (code: string) => {
    setBusy(code);
    try { await axios.post("/api/admin/exchange-rates", { code }); toast.success(dt("اعتُمد السعر الجديد لـ {0}", [code])); await load(); }
    catch { toast.error(dt("تعذر اعتماد السعر")); }
    finally { setBusy(null); }
  };

  if (forbidden) return null;
  const kindLabel = (row: Row) => row.kind === "base" ? dt("أساس") : row.kind === "pegged" ? dt("سعر ثابت") : row.kind === "display" ? dt("عرض فقط") : dt("سعر متغير");
  const status = (row: Row) => row.unavailable === "held" ? dt("موقوفة حتى المراجعة") : row.unavailable === "stale" ? dt("مخفية: السعر قديم") : row.unavailable === "missing" ? dt("مخفية: لا يوجد سعر") : dt("ظاهرة");

  return (
    <Card className="p-5 sm:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900">{dt("أسعار الصرف")}</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {dtx("تُحدَّث كل ساعة. العملات المربوطة بالدولار بسعرها الثابت. أي قفزة أكبر من 10% في سعر متغير تُوقَف حتى تعتمدها هنا، وإذا تأخر التحديث أكثر من {0} ساعة تُخفى العملات المتغيرة ويرى الزائر الدولار.", [data?.staleAfterHours ?? 36])}
        </p>
        {data?.fetchedAt ? <p className="text-xs text-slate-500 mt-1" dir="ltr">{new Date(data.fetchedAt).toLocaleString("en-GB")}</p> : null}
      </div>
      {!data ? <Loader2 className="w-5 h-5 animate-spin text-slate-400" /> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-slate-500 text-start">
              <th className="py-2 text-start font-medium">{dt("العملة")}</th>
              <th className="py-2 text-start font-medium">{dt("لكل دولار")}</th>
              <th className="py-2 text-start font-medium">{dt("النوع")}</th>
              <th className="py-2 text-start font-medium">{dt("الحالة")}</th>
              <th />
            </tr></thead>
            <tbody>
              {data.currencies.map(row => (
                <tr key={row.code} className="border-t">
                  <td className="py-2 font-semibold" dir="ltr">{row.code}</td>
                  <td className="py-2" dir="ltr">{fmt(row.rate)}{row.held ? <span className="text-amber-700"> → {fmt(row.held.proposed)}</span> : null}</td>
                  <td className="py-2">{kindLabel(row)}</td>
                  <td className={`py-2 ${row.unavailable ? "text-amber-700 font-medium" : "text-emerald-700"}`}>{status(row)}</td>
                  <td className="py-2 text-end">
                    {row.held ? (
                      <Button type="button" size="sm" variant="outline" disabled={busy === row.code} onClick={() => void accept(row.code)}>
                        {busy === row.code ? <Loader2 className="w-4 h-4 animate-spin" /> : dt("اعتماد السعر الجديد")}
                      </Button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
