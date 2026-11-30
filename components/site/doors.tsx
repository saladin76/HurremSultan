import { Link } from "@/i18n/navigation";

/** The three giving doors (zakat / waqf / #هي_السند) that close many pages. */
export function GivingDoors({ className = "section container" }: { className?: string }) {
  return (
    <section className={className}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Link href="/zakat" className="flex flex-col gap-2 rounded-[28px] bg-green-mint p-7"><b className="font-display text-3xl text-green">واحدٌ من أربعين</b><span className="text-ink-body">احسب زكاتك ووزّعها كما تحب ←</span></Link>
        <Link href="/waqf" className="flex flex-col gap-2 rounded-[28px] bg-gold-cream p-7"><b className="font-display text-3xl text-gold-ink">الوقف لا يشيخ</b><span className="text-ink-body">صمّم وقفك ولوحته ←</span></Link>
        <Link href="/she-is-the-support" className="flex flex-col gap-2 rounded-[28px] bg-pink-blush p-7"><b className="font-display text-3xl text-pink">#هي_السند</b><span className="text-ink-body">كن سندًا لامرأة تسند بيتًا ←</span></Link>
      </div>
    </section>
  );
}
