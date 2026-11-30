import { Link } from "@/i18n/navigation";
import { getProject } from "@/lib/data/projects";
import { ProjectCard } from "@/components/site/project-card";

export default function NotFound() {
  const picks = ["sudan-emergency", "gaza-orphans", "solar-well-6"].map((s) => getProject(s)!);
  return (
    <div dir="rtl" lang="ar">
      <section className="container pt-10 md:pt-16">
        <div className="relative overflow-hidden rounded-[32px] bg-white p-7 text-center shadow-card md:p-14">
          <svg aria-hidden viewBox="0 0 600 220" className="mx-auto h-[150px] w-full max-w-[520px] md:h-[200px]">
            <circle cx="300" cy="110" r="96" fill="none" stroke="#E3F2EF" strokeWidth="18" />
            <path d="M204 110a96 96 0 0 1 150-79" fill="none" stroke="#C764A6" strokeWidth="18" strokeLinecap="round" />
            <text x="300" y="138" textAnchor="middle" fontFamily="Zain" fontWeight="800" fontSize="84" fill="#173E48">404</text>
          </svg>
          <h1 className="mt-4 text-[clamp(32px,4.4vw,52px)] font-extrabold">الطريق انقطع هنا.. لكن الخير لا ينقطع</h1>
          <p className="mx-auto mt-3 max-w-xl text-[17px] leading-[1.8] text-ink-body">الصفحة التي تبحث عنها غير موجودة أو نُقلت. ابحث عمّا تريد، أو اختر من هذه الأبواب.</p>
          <form action="/ar/search" className="mx-auto mt-6 flex max-w-lg gap-2 rounded-full bg-ivory p-1.5">
            <input name="q" aria-label="ابحث في الموقع" placeholder="ابحث: زكاة، بئر، أيتام…" className="h-12 min-w-0 flex-1 bg-transparent px-4 outline-none" />
            <button className="rounded-full bg-green px-6 font-bold text-white">ابحث</button>
          </form>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Link href="/" className="chip">الرئيسية</Link>
            <Link href="/projects" className="chip">مشاريعنا</Link>
            <Link href="/zakat" className="chip">الزكاة</Link>
            <Link href="/waqf" className="chip">الأوقاف</Link>
            <Link href="/contact-us" className="chip">تواصل معنا</Link>
          </div>
        </div>
      </section>
      <section className="section container">
        <h2 className="mb-5 text-[clamp(26px,3vw,36px)] font-bold">أو ابدأ من هنا</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{picks.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </section>
    </div>
  );
}
