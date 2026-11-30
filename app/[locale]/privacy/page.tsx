import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArabicOnly } from "@/components/site/arabic-only";
import { ORG } from "@/lib/data/site";

export const metadata: Metadata = { title: "الخصوصية وحماية البيانات" };

const PRIV: [string, string][] = [
  ["من نحن ونطاق السياسة", "وقف حُرّم سلطان هو المسؤول عن معالجة البيانات، ويلتزم بالمعايير الدولية لحماية البيانات والقوانين السارية، ويتخذ التدابير التقنية والإدارية اللازمة. تشمل السياسة المتبرعين والمستفيدين والزوار والشركاء، ولا تشمل موظفي الوقف والمتقدمين للعمل."],
  ["البيانات التي نعالجها", "بيانات الهوية والتواصل: الاسم واللقب ورقم الهوية أو الجواز والعنوان والهاتف والبريد. وبيانات أخرى منها: التوقيع، وتسجيلات الكاميرات في مقراتنا، وتسجيلات مركز الاتصال، والبيانات البنكية وبيانات الدفع، وسجلات ملفات تعريف الارتباط في الموقع."],
  ["لماذا نعالجها", "لتقديم خدمات الوقف ومشاريعه الإنسانية، وإنجاز المعاملات الإدارية ومعالجة التبرعات والتواصل معك، وإدارة علاقتنا بالشركاء والمتبرعين والمتطوعين والموردين، والوفاء بالالتزامات التعاقدية ومطابقة حسابات التبرعات والمساعدات، وحفظ الأمن في مقراتنا، وتمكين المشاركة في البرامج والفعاليات."],
  ["كيف نجمعها ونحفظها", "شفهيًا أو كتابيًا أو إلكترونيًا عبر المكاتب ومركز الاتصال والموقع ووسائل التواصل والتطبيقات. تُحفظ في أنظمة آمنة إلكترونية وورقية، وتُستخدم فقط للأغراض المعلنة، وتُحفظ طوال المدة القانونية أو ما يقتضيه الغرض، ثم تُحذف أو تُتلف أو تُجهّل."],
  ["مع من نشاركها", "الجهات المفوّضة والممثلون والشركاء الميدانيون العاملون لصالح الوقف؛ والجهات الرقابية والرسمية المخوّلة قانونًا؛ والبنوك والمؤسسات المالية لمعالجة التبرعات بأمان؛ والمستشارون الضريبيون والقانونيون والمدققون ومزودو الخدمات داخل تركيا وخارجها."],
  ["حقوقك", "أن تعرف إن كانت بياناتك تُعالَج، وأن تطلب معلومات عن ذلك، وأن تعرف الغرض ومطابقته، وأن تعرف الجهات التي نُقلت إليها داخليًا وخارجيًا، وأن تطلب تصحيح الناقص أو الخاطئ، وأن تطلب الحذف أو الإتلاف وفق الشروط القانونية، وأن تعترض على نتيجة سلبية مبنية على تحليل آلي فقط، وأن تطالب بالتعويض عن ضرر المعالجة غير المشروعة."],
  ["كيف تتواصل معنا", `قدّم طلبًا مكتوبًا ببيانات هويتك: باليد، أو عبر كاتب العدل، أو ببريد إلكتروني آمن موقّع إلكترونيًا إلى ${ORG.email}. العنوان: ${ORG.address}.`],
];

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return (
    <ArabicOnly>
      <section className="container pt-9 md:pt-16">
        <span className="font-bold text-pink">الخصوصية وحماية البيانات</span>
        <h1 className="mt-1.5 text-[clamp(38px,5vw,66px)] font-extrabold leading-none">بياناتك أمانة<br /><span className="text-green">كعطائك</span></h1>
        <p className="mt-3.5 max-w-[720px] text-[17px] leading-[1.85] text-ink-body">لا نشارك بياناتك مع طرف ثالث أو نستخدمها لغرض آخر دون إذنك الصريح. هذه خلاصة سياستنا بلغة واضحة، وفق قانون حماية البيانات الشخصية التركي (KVKK).</p>
      </section>
      <section className="container mt-7 flex flex-col items-start gap-6 lg:flex-row">
        <nav className="flex w-full flex-col gap-0.5 rounded-3xl bg-white p-5 lg:sticky lg:top-24 lg:max-w-[340px]">
          <b className="mb-2 font-display text-xl">المحتويات</b>
          {PRIV.map(([t], i) => <a key={t} href={`#s${i}`} className="rounded-xl px-2.5 py-2 hover:bg-ivory">{i + 1}. {t}</a>)}
          <Link href="/contact-us" className="mt-3.5 rounded-full bg-green-mint py-3 text-center font-bold text-green">سؤال عن بياناتك؟</Link>
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-3.5">
          {PRIV.map(([t, d], i) => (
            <section key={t} id={`s${i}`} className="scroll-mt-24 rounded-[22px] bg-white p-[clamp(18px,2.6vw,30px)]">
              <div className="flex items-baseline gap-3"><b className="font-display text-3xl text-pink">{String(i + 1).padStart(2, "0")}</b><h2 className="text-[clamp(22px,2.4vw,28px)] font-bold">{t}</h2></div>
              <p className="mt-2.5 leading-[1.9] text-ink-body">{d}</p>
            </section>
          ))}
        </div>
      </section>
    </ArabicOnly>
  );
}
