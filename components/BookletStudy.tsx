"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { bookletSections } from "@/data/booklet";
import { questions } from "@/data/questions";

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function BookletStudy() {
  const [activeId, setActiveId] = useState(bookletSections[0].id);
  const [openQA, setOpenQA] = useState<string | null>(null);
  const section = bookletSections.find((s) => s.id === activeId)!;
  const sectionQuestions = questions.filter((q) => q.topicId === activeId).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl bg-forest px-8 py-10 text-center text-parchment shadow-xl"
      >
        <span className="inline-block mb-3 rounded-full border border-gold/50 px-4 py-1 text-sm text-gold-soft">
          منسوخة حرفياً من ملزمة (آراء السادس لعبتي)
        </span>
        <h1 className="font-amiri text-4xl md:text-5xl font-bold">
          مادة الأدب والنصوص
        </h1>
        <div className="gold-underline mx-auto my-5 w-36" />
        <p className="text-parchment/75 max-w-2xl mx-auto leading-relaxed">
          سبعة أقسام مرتبة من صفحات الملزمة: الأدب الحديث، الأجناس الوافدة، مدرسة الإحياء،
          الموشّح، علي الشرقي، السيف والقلم، وحافظ إبراهيم — مع اختبار لكل قسم.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/quiz/booklet"
            className="rounded-xl bg-gold px-5 py-2.5 font-bold text-forest hover:bg-gold-soft transition-colors"
          >
            اختبار الملزمة الشامل
          </Link>
          <Link
            href="/exam"
            className="rounded-xl border border-gold/50 px-5 py-2.5 font-bold text-gold-soft hover:bg-forest-soft transition-colors"
          >
            الامتحان الشامل (كل المحاور)
          </Link>
        </div>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        <nav className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {bookletSections.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setActiveId(s.id);
                setOpenQA(null);
              }}
              className={`shrink-0 flex items-center gap-3 rounded-2xl border px-4 py-3 text-right transition-all ${
                s.id === activeId
                  ? "border-gold bg-forest text-parchment shadow-md"
                  : "border-forest/10 bg-white/70 text-ink hover:border-gold/60 hover:-translate-y-0.5"
              }`}
            >
              <span className="text-xl">{s.icon}</span>
              <span className="leading-snug">
                <span className="block font-bold text-sm">{s.title}</span>
                <span
                  className={`block text-xs ${
                    s.id === activeId ? "text-gold-soft" : "text-ink/50"
                  }`}
                >
                  {s.pagesLabel}
                </span>
              </span>
            </button>
          ))}
        </nav>

        <AnimatePresence mode="wait">
          <motion.section
            key={section.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
            className="paper-texture rounded-3xl border border-forest/10 p-6 md:p-10 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-amiri text-3xl font-bold text-forest">
                <span className="ml-2">{section.icon}</span>
                {section.title}
              </h2>
              <a
                href={`${bp}/reader?page=${section.page}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-forest/20 px-4 py-1.5 text-sm text-forest hover:bg-forest hover:text-parchment transition-colors"
              >
                📖 عرض في الكتاب — {section.pagesLabel}
              </a>
            </div>
            <div className="gold-underline w-24 mt-4 mb-6" />

            {section.intro && (
              <p className="font-amiri text-lg leading-loose text-ink/90 border-r-4 border-gold pr-4 mb-6">
                {section.intro}
              </p>
            )}

            {section.points.length > 0 && (
              <ul className="space-y-3 mb-8">
                {section.points.map((p, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * i, duration: 0.4 }}
                    className="flex gap-3 rounded-2xl bg-white/70 border border-forest/10 px-5 py-4 leading-relaxed"
                  >
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />
                    <span className="text-ink/85">{p}</span>
                  </motion.li>
                ))}
              </ul>
            )}

            {section.qa.length > 0 && (
              <div className="mb-8">
                <h3 className="font-amiri text-xl font-bold text-forest mb-3">
                  أسئلة وأجوبة من الملزمة
                </h3>
                <div className="space-y-3">
                  {section.qa.map((item, i) => {
                    const key = `${section.id}-qa-${i}`;
                    const open = openQA === key;
                    return (
                      <div
                        key={key}
                        className="rounded-2xl border border-forest/15 bg-forest/[0.04] overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenQA(open ? null : key)}
                          className="flex w-full items-center justify-between gap-3 px-5 py-4 text-right font-bold text-forest hover:bg-forest/5 transition-colors"
                        >
                          <span>
                            <span className="text-gold">س/ </span>
                            {item.q}
                          </span>
                          <span
                            className={`text-gold transition-transform ${open ? "rotate-45" : ""}`}
                          >
                            ＋
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <p className="px-5 pb-5 leading-relaxed text-ink/85">
                                <span className="font-bold text-forest">ج/ </span>
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {section.vocab && section.vocab.length > 0 && (
              <div className="mb-8">
                <h3 className="font-amiri text-xl font-bold text-forest mb-3">
                  معاني المفردات
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {section.vocab.map((v) => (
                    <div
                      key={v.word}
                      className="rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3"
                    >
                      <div className="font-amiri font-bold text-forest text-lg">
                        {v.word}
                      </div>
                      <div className="text-sm text-ink/70 mt-1">{v.meaning}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sectionQuestions > 0 && (
              <Link
                href={`/quiz/booklet?topic=${section.id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 font-bold text-parchment hover:bg-forest-soft transition-colors"
              >
                ✍️ اختبار قسم «{section.title}» ({sectionQuestions} سؤال)
              </Link>
            )}
          </motion.section>
        </AnimatePresence>
      </div>
    </div>
  );
}
