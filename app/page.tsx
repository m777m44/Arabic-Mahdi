import Link from "next/link";
import { topics } from "@/data/content";

const icons: Record<string, string> = {
  mahjar: "🕌",
  naima: "🌒",
  free_verse: "🕊️",
  sayyab: "🌧️",
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden bg-forest text-parchment">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <span className="inline-block mb-4 px-4 py-1 text-sm rounded-full border border-gold/60 text-gold-soft">
            منصة الدراسة التفاعلية
          </span>
          <h1 className="font-amiri text-5xl md:text-6xl font-bold leading-tight">
            الأدب العربي الحديث
          </h1>
          <div className="gold-underline my-6 mx-auto w-40" />
          <p className="text-lg text-parchment/80 max-w-2xl mx-auto leading-relaxed">
            مادة متكاملة للدراسة والمراجعة: مدرسة المهجر، ميخائيل نعيمة، مدرسة الشعر الحر،
            وبدر شاكر السياب — نصوص حرفية، تحليل، معجم شعري، اختبارات تفاعلية وبطاقات حفظ.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/exam"
              className="rounded-xl bg-gold px-6 py-3 font-bold text-forest hover:bg-gold-soft transition-colors"
            >
              وضع الامتحان الشامل
            </Link>
            <Link
              href="/flashcards"
              className="rounded-xl border border-gold/50 px-6 py-3 font-bold text-gold-soft hover:bg-forest-soft transition-colors"
            >
              بطاقات الحفظ
            </Link>
            <Link
              href="/reader"
              className="rounded-xl bg-parchment px-6 py-3 font-bold text-forest hover:bg-white transition-colors"
            >
              📖 كتاب: آراء السادس — لعبتي
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-4 pt-16">
        <Link
          href="/booklet"
          className="group relative block overflow-hidden rounded-3xl bg-gradient-to-l from-forest to-forest-soft p-8 text-parchment shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all"
        >
          <div className="flex flex-wrap items-center gap-6">
            <span className="text-5xl">📚</span>
            <div className="flex-1 min-w-60">
              <h3 className="font-amiri text-2xl font-bold group-hover:text-gold-soft transition-colors">
                ملزمة الأدب والنصوص — أقسام مرتبة
              </h3>
              <p className="mt-2 text-parchment/75 leading-relaxed">
                سبعة أقسام منسوخة من ملزمة (آراء السادس لعبتي): الأدب الحديث، الأجناس الوافدة،
                مدرسة الإحياء، الموشّح، علي الشرقي، السيف والقلم، وحافظ إبراهيم — مع اختبارات
                لكل قسم ورابط لصفحات الكتاب الأصلية.
              </p>
              <div className="mt-4 flex gap-3 text-sm">
                <span className="rounded-full bg-gold/20 px-3 py-1 text-gold-soft">دراسة تفاعلية</span>
                <span className="rounded-full bg-parchment/10 px-3 py-1 text-parchment/85">اختبار لكل قسم</span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="font-amiri text-3xl font-bold text-forest mb-2">المحاور الأربعة</h2>
        <div className="gold-underline w-28 mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {topics.map((t) => (
            <Link
              key={t.id}
              href={`/study/${t.id}`}
              className="group rounded-2xl border border-forest/15 bg-white/60 p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <span className="text-4xl">{icons[t.id] ?? "📖"}</span>
              <h3 className="font-amiri text-2xl font-bold text-forest mt-4 group-hover:text-gold transition-colors">
                {t.title}
              </h3>
              <p className="mt-2 text-ink/70 leading-relaxed">
                {t.biography
                  ? t.biography.slice(0, 110) + "…"
                  : t.content![0].slice(0, 110) + "…"}
              </p>
              <div className="mt-4 flex gap-3 text-sm">
                <span className="rounded-full bg-forest/10 px-3 py-1 text-forest">دراسة</span>
                <span className="rounded-full bg-gold/15 px-3 py-1 text-forest">اختبار تفاعلي</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-forest/10 py-8 text-center text-sm text-ink/60">
        منصة الأدب العربي — نصوص المحتوى حرفية من ملخصات المادة
      </footer>
    </main>
  );
}
