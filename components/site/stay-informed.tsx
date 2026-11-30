import { ORG } from "@/lib/data/site";

export function StayInformed() {
  return (
    <section className="section container">
      <div className="flex flex-wrap items-center gap-5 rounded-[28px] bg-green-mint p-[clamp(22px,3.5vw,40px)]">
        <div className="flex-[1_1_300px]"><b className="font-display text-[clamp(26px,3vw,36px)]">ابقَ على اطلاع</b><p className="mt-1.5 text-ink-body">أخبار الميدان وتقارير مشاريعك، على القناة التي تفضّلها.</p></div>
        <div className="flex flex-wrap gap-2">
          <a href={ORG.whatsappLink} className="rounded-full bg-green px-5 py-3 font-bold text-white">واتساب</a>
          <a href="https://t.me/" className="rounded-full bg-white px-5 py-3 font-bold text-green">تيليجرام</a>
          <a href={`mailto:${ORG.email}?subject=اشتراك في النشرة`} className="rounded-full bg-white px-5 py-3 font-bold text-green">البريد</a>
        </div>
      </div>
    </section>
  );
}
