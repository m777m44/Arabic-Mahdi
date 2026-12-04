"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { topics } from "@/data/content";

type Card = { front: string; back: string; tag: string };

export default function Flashcards() {
  const cards = useMemo<Card[]>(() => {
    const list: Card[] = [];
    for (const t of topics) {
      (t.vocabulary ?? []).forEach((v) =>
        list.push({ front: v.word, back: v.meaning, tag: t.title })
      );
      (t.analysis ?? []).forEach((a, i) =>
        list.push({ front: `${t.title} — تحليل (${i + 1})`, back: a, tag: t.title })
      );
    }
    return list;
  }, []);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = cards[index];

  const next = () => {
    setFlipped(false);
    setIndex((v) => (v + 1) % cards.length);
  };
  const prev = () => {
    setFlipped(false);
    setIndex((v) => (v - 1 + cards.length) % cards.length);
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-amiri text-3xl font-bold text-forest">بطاقات الحفظ</h1>
          <p className="text-sm text-ink/60 mt-1">المعجم الشعري والتحليل — اضغط البطاقة لقلبها</p>
        </div>
        <span className="rounded-full bg-forest/10 px-4 py-1 text-sm text-forest">
          {index + 1} / {cards.length}
        </span>
      </div>

      <motion.div
        onClick={() => setFlipped((f) => !f)}
        className="cursor-pointer rounded-2xl border border-gold/40 bg-white/80 p-10 shadow-lg min-h-[280px] flex items-center justify-center text-center"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div style={{ transform: flipped ? "rotateY(180deg)" : undefined }}>
          <p className="text-xs text-gold mb-3">{card.tag}</p>
          {flipped ? (
            <p className="leading-loose text-lg text-ink">{card.back}</p>
          ) : (
            <p className="font-amiri text-4xl font-bold text-forest">{card.front}</p>
          )}
        </div>
      </motion.div>

      <div className="mt-8 flex justify-center gap-4">
        <button
          onClick={prev}
          className="rounded-xl border border-forest/20 px-6 py-3 font-bold text-forest hover:bg-forest/5 transition-colors"
        >
          السابقة
        </button>
        <button
          onClick={next}
          className="rounded-xl bg-forest px-6 py-3 font-bold text-parchment hover:bg-forest-soft transition-colors"
        >
          التالية
        </button>
      </div>
    </main>
  );
}
