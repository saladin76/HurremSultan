"use client";

import Link from "next/link";
import { Building2, FileText, Sparkles, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { dashDir, dt } from "@/lib/dashboard/i18n";
import { SITE_PAGES } from "@/lib/site-pages/registry";

/** Dashboard → محتوى صفحات الموقع: the pages whose text and images admins edit, and the foundation's details. */
export default function SitePagesIndex() {
  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-10" dir={dashDir()}>
      <header className="rounded-xl border bg-white p-4 shadow-sm">
        <h1 className="text-xl font-bold">{dt("محتوى صفحات الموقع")}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {dt("نصوص الصفحات وصورها بكل اللغات. ما لا تغيّره يبقى كما في التصميم المعتمد.")}
        </p>
      </header>
      <Link href="/dashboard/site-pages/identity" className="block">
        <Card className="flex items-center gap-4 p-5 transition hover:border-slate-400">
          <Building2 className="h-6 w-6 text-slate-500" />
          <div>
            <h2 className="font-bold">{dt("بيانات المؤسسة")}</h2>
            <p className="text-sm text-slate-500">{dt("البريد والهاتف وواتساب والعنوان وحسابات التواصل والسجل الرسمي")}</p>
          </div>
        </Card>
      </Link>
      <Link href="/dashboard/site-pages/ambassadors" className="block">
        <Card className="flex items-center gap-4 p-5 transition hover:border-slate-400">
          <Users className="h-6 w-6 text-slate-500" />
          <div>
            <h2 className="font-bold">{dt("سفراء الإحسان")}</h2>
            <p className="text-sm text-slate-500">{dt("صورة واسم وصفة كل سفير، لقسم الصفحة الرئيسية")}</p>
          </div>
        </Card>
      </Link>
      <Link href="/dashboard/site-pages/board" className="block">
        <Card className="flex items-center gap-4 p-5 transition hover:border-slate-400">
          <Users className="h-6 w-6 text-slate-500" />
          <div>
            <h2 className="font-bold">{dt("مجلس الأمناء والإدارة التنفيذية")}</h2>
            <p className="text-sm text-slate-500">{dt("صورة واسم وصفة ونبذة كل عضو، لصفحة «الإدارة»")}</p>
          </div>
        </Card>
      </Link>
      <Link href="/dashboard/site-pages/sectors" className="block">
        <Card className="flex items-center gap-4 p-5 transition hover:border-slate-400">
          <Building2 className="h-6 w-6 text-slate-500" />
          <div>
            <h2 className="font-bold">{dt("قطاعات عملنا")}</h2>
            <p className="text-sm text-slate-500">{dt("عناوين وصور القطاعات والتصنيفات التي تضمها، لصفحة «قطاعات عملنا»")}</p>
          </div>
        </Card>
      </Link>
      <Link href="/dashboard/site-pages/scene" className="block">
        <Card className="flex items-center gap-4 p-5 transition hover:border-slate-400">
          <Sparkles className="h-6 w-6 text-slate-500" />
          <div>
            <h2 className="font-bold">{dt("ابنِ عطاءك بيدك")}</h2>
            <p className="text-sm text-slate-500">{dt("ربط عناصر المشهد التفاعلي في الصفحة الرئيسية بالمشاريع والمبالغ")}</p>
          </div>
        </Card>
      </Link>
      <div className="grid gap-3 sm:grid-cols-2">
        {SITE_PAGES.map((page) => (
          <Link key={page.key} href={`/dashboard/site-pages/${page.key}`} className="block">
            <Card className="flex items-center gap-4 p-5 transition hover:border-slate-400">
              <FileText className="h-5 w-5 text-slate-500" />
              <span className="font-semibold">{dt(page.title)}</span>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
