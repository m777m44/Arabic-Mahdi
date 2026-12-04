"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Question } from "@/data/questions";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizEngine({
  questions,
  title,
  backHref = "/",
}: {
  questions: Question[];
  title: string;
  backHref?: string;
}) {
  const quiz = useMemo(() => shuffle(questions), [questions]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = quiz[index];

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answerIndex) setScore((s) => s + 1);
    setTimeout(() => {
      if (index + 1 >= quiz.length) setDone(true);
      else {
        setIndex((v) => v + 1);
        setPicked(null);
      }
    }, 900);
  };

  if (done) {
    const pct = Math.round((score / quiz.length) * 100);
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-2xl border border-gold/40 bg-white/70 p-12 shadow-lg"
        >
          <h2 className="font-amiri text-3xl font-bold text-forest">اكتمل الاختبار</h2>
          <div className="gold-underline my-5 mx-auto w-32" />
          <p className="text-6xl font-extrabold text-gold">{pct}%</p>
          <p className="mt-3 text-lg text-ink">
            نتيجتك: {score} من {quiz.length}
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href={backHref}
              className="rounded-xl bg-forest px-6 py-3 font-bold text-parchment hover:bg-forest-soft transition-colors"
            >
              العودة
            </Link>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <div className="flex items-center justify-between text-sm text-ink/70 mb-2">
        <span>{title}</span>
        <span>
          السؤال {index + 1} / {quiz.length}
        </span>
      </div>
      <div className="h-2 rounded-full bg-forest/10 mb-8">
        <div
          className="h-2 rounded-full bg-gold transition-all"
          style={{ width: `${((index + 1) / quiz.length) * 100}%` }}
        />
      </div>

      <motion.div
        key={index}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-2xl border border-forest/15 bg-white/70 p-8 shadow-sm"
      >
        <h2 className="text-xl font-bold leading-relaxed text-forest mb-6">{q.question}</h2>
        <div className="space-y-3">
          {q.choices.map((c, i) => {
            const isCorrect = picked !== null && i === q.answerIndex;
            const isWrong = picked === i && i !== q.answerIndex;
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                className={`w-full rounded-xl border px-5 py-4 text-right font-medium transition-colors ${
                  isCorrect
                    ? "bg-forest text-parchment border-forest"
                    : isWrong
                    ? "bg-red-100 border-red-400 text-red-700"
                    : "border-forest/20 hover:bg-gold/10"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </motion.div>
    </main>
  );
}
