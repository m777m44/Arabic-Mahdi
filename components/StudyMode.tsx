"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Topic, Vocab } from "@/data/content";

function VocabModal({ item, onClose }: { item: Vocab; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-md rounded-2xl bg-parchment p-8 shadow-2xl border border-gold/40"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <h4 className="font-amiri text-3xl font-bold text-forest">{item.word}</h4>
          <div className="gold-underline my-4 w-20" />
          <p className="text-lg leading-relaxed text-ink">{item.meaning}</p>
          <button
            onClick={onClose}
            className="mt-6 rounded-lg bg-forest px-5 py-2 font-bold text-parchment hover:bg-forest-soft transition-colors"
          >
            فهمت
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function PoemText({ poem, vocabulary }: { poem: string; vocabulary: Vocab[] }) {
  const [active, setActive] = useState<Vocab | null>(null);

  const renderLine = (line: string, i: number) => {
    let parts: { text: string; vocab?: Vocab }[] = [{ text: line }];
    for (const v of vocabulary) {
      const next: { text: string; vocab?: Vocab }[] = [];
      for (const part of parts) {
        if (part.vocab !== undefined || !part.text.includes(v.word)) {
          next.push(part);
          continue;
        }
        const splits = part.text.split(v.word);
        for (let j = 0; j < splits.length; j++) {
          if (splits[j]) next.push({ text: splits[j] });
          if (j < splits.length - 1) next.push({ text: v.word, vocab: v });
        }
      }
      parts = next;
    }
    return (
      <p key={i} className="font-amiri text-2xl leading-loose">
        {parts.map((p, j) =>
          p.vocab ? (
            <button
              key={j}
              onClick={() => setActive(p.vocab!)}
              className="rounded bg-gold/25 px-1 font-bold text-forest underline decoration-gold decoration-2 underline-offset-4 hover:bg-gold/40 transition-colors"
              title="اضغط لعرض المعنى"
            >
              {p.text}
            </button>
          ) : (
            <span key={j}>{p.text}</span>
          )
        )}
      </p>
    );
  };

  return (
    <div>
      {poem.split("\n").map(renderLine)}
      {active && <VocabModal item={active} onClose={() => setActive(null)} />}
    </div>
  );
}

export default function StudyMode({ topic }: { topic: Topic }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/" className="text-sm text-forest/70 hover:text-gold transition-colors">
        ← العودة للرئيسية
      </Link>
      <h1 className="font-amiri text-4xl font-bold text-forest mt-4">{topic.title}</h1>
      <div className="gold-underline my-5 w-32" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-forest/15 bg-white/70 p-8 shadow-sm space-y-6">
          {topic.biography && (
            <section>
              <h2 className="font-amiri text-2xl font-bold text-forest mb-3">سيرته</h2>
              <p className="leading-loose text-ink">{topic.biography}</p>
            </section>
          )}
          {topic.poem_title && (
            <section>
              <h2 className="font-amiri text-2xl font-bold text-forest mb-3">{topic.poem_title}</h2>
              <p className="text-sm text-gold mb-3">
                الكلمات المظللة قابلة للنقر لعرض معناها من المعجم الشعري
              </p>
              <PoemText poem={topic.poem!} vocabulary={topic.vocabulary ?? []} />
            </section>
          )}
          {topic.content && (
            <section>
              <h2 className="font-amiri text-2xl font-bold text-forest mb-3">المحتوى</h2>
              <ul className="space-y-4">
                {topic.content.map((c, i) => (
                  <li key={i} className="leading-loose text-ink flex gap-3">
                    <span className="shrink-0 mt-1 h-2 w-2 rounded-full bg-gold" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="rounded-2xl border border-forest/15 bg-forest text-parchment p-8 shadow-sm">
          <h2 className="font-amiri text-2xl font-bold text-gold-soft mb-6">التحليل والأسئلة</h2>
          <ul className="space-y-5">
            {(topic.analysis ?? []).map((a, i) => (
              <li key={i} className="rounded-xl bg-forest-soft/70 p-5 leading-loose text-parchment/90">
                {a}
              </li>
            ))}
          </ul>

          {topic.vocabulary && (
            <div className="mt-8">
              <h3 className="font-amiri text-xl font-bold text-gold-soft mb-3">المعجم الشعري</h3>
              <div className="grid grid-cols-1 gap-3">
                {topic.vocabulary.map((v) => (
                  <div key={v.word} className="rounded-lg border border-gold/30 p-4">
                    <span className="font-amiri font-bold text-gold">{v.word}</span>
                    <span className="text-parchment/80">: {v.meaning}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Link
            href={`/quiz/${topic.id}`}
            className="mt-8 inline-block rounded-xl bg-gold px-6 py-3 font-bold text-forest hover:bg-gold-soft transition-colors"
          >
            ابدأ اختبار هذا المحور
          </Link>
        </div>
      </div>
    </main>
  );
}
