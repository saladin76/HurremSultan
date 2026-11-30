import { Link } from "@/i18n/navigation";
import { getProject } from "@/lib/data/projects";
import { ProjectCard } from "@/components/site/project-card";

export default function NotFound() {
  const picks = ["sudan-emergency", "gaza-orphans", "solar-well-6"].map((s) => getProject(s)!);
  return (
    <div dir="rtl" lang="ar">
      <section className="container pt-10 md:pt-16">
        <div className="relative overflow-hidden rounded-[32px] bg-white p-7 text-center shadow-card md:p-14">
          <div className="relative flex justify-center"><b className="font-display text-[clamp(140px,22vw,260px)] font-extrabold leading-none text-green-mint">404</b><img src="/images/logo-nisa.png" alt="" className="absolute left-1/2 top-1/2 h-[clamp(70px,10vw,120px)] -translate-x-1/2 -translate-y-1/2" /></div>
          <h1 className="mt-2 text-[clamp(36px,4.6vw,60px)] font-extrabold leading-[1.1]">ضلّت هذه الصفحة طريقها<br /><span className="text-green">والخير لا يضلّ</span></h1>
          <p className="mx-auto mt-3 max-w-xl text-[17px] leading-[1.8] text-ink-body">ربما نُقلت أو انتهت حملتها. ابحث عمّا تريد، أو جرّب أحد هذه الطرق:</p>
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
