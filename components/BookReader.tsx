"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const TOTAL = 142;
const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const pageSrc = (n: number) => `${bp}/book/pages/p${String(n).padStart(3, "0")}.jpg`;
const thumbSrc = (n: number) => `${bp}/book/thumbs/p${String(n).padStart(3, "0")}.jpg`;

export default function BookReader() {
  const search = useSearchParams();
  const initialPage = Math.min(TOTAL, Math.max(1, Number(search.get("page")) || 1));
  const [reading, setReading] = useState(initialPage > 1);
  const [page, setPage] = useState(initialPage);
  const [dir, setDir] = useState(1);
  const [thumbs, setThumbs] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (n: number, d: number) => {
      if (n < 1 || n > TOTAL) return;
      setDir(d);
      setPage(n);
    },
    []
  );

  const next = useCallback(() => go(page + 1, 1), [go, page]);
  const prev = useCallback(() => go(page - 1, -1), [go, page]);

  useEffect(() => {
    if (!reading) return;
    const img1 = new Image();
    img1.src = pageSrc(Math.min(TOTAL, page + 1));
    const img2 = new Image();
    img2.src = pageSrc(Math.max(1, page - 1));
  }, [reading, page]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!reading) return;
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
      if (e.key === "Escape") {
        setZoom(false);
        setThumbs(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reading, next, prev]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else containerRef.current?.requestFullscreen();
  };

  if (!reading) {
    return (
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mx-auto max-w-5xl px-4 py-14 text-center"
      >
        <h1 className="font-amiri text-4xl md:text-5xl font-bold text-forest">
          آراء السادس — لعبتي
        </h1>
        <div className="gold-underline my-6 mx-auto w-40" />
        <p className="text-ink/70 mb-10">كتاب تفاعلي من {TOTAL} صفحة — قراءة أنيقة وسلسة</p>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative mx-auto w-56 md:w-72"
        >
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl bg-forest/20 blur-md" />
          <img
            src={pageSrc(1)}
            alt="غلاف الكتاب"
            className="relative rounded-xl shadow-2xl border-4 border-white"
          />
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setReading(true)}
          className="mt-12 rounded-2xl bg-gold px-10 py-4 text-lg font-bold text-forest shadow-lg hover:bg-gold-soft transition-colors"
        >
          ابدأ القراءة
        </motion.button>

        <p className="mt-6 text-sm text-ink/50">
          تنقّل بالسحب أو بأسهم لوحة المفاتيح — واضغط على الصفحة لتكبيرها
        </p>
      </motion.main>
    );
  }

  return (
    <div ref={containerRef} className="fixed inset-0 z-40 flex flex-col bg-charcoal">
      <header className="flex items-center gap-3 bg-forest px-4 py-3 text-parchment">
        <button
          onClick={() => setReading(false)}
          className="rounded-lg border border-parchment/30 px-3 py-1.5 text-sm hover:bg-forest-soft transition-colors"
        >
          ✕ إغلاق
        </button>
        <div className="flex-1 text-center font-amiri font-bold truncate">
          آراء السادس — لعبتي
        </div>
        <button
          onClick={() => setThumbs(true)}
          className="rounded-lg border border-parchment/30 px-3 py-1.5 text-sm hover:bg-forest-soft transition-colors"
        >
          ☰ الصفحات
        </button>
        <button
          onClick={toggleFullscreen}
          className="hidden sm:block rounded-lg border border-parchment/30 px-3 py-1.5 text-sm hover:bg-forest-soft transition-colors"
        >
          ⛶ ملء الشاشة
        </button>
      </header>

      <div className="h-1 w-full bg-forest/40">
        <div
          className="h-1 bg-gold transition-all duration-300"
          style={{ width: `${(page / TOTAL) * 100}%` }}
        />
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-2 md:p-6">
        <AnimatePresence custom={dir} mode="popLayout" initial={false}>
          <motion.img
            key={page}
            src={pageSrc(page)}
            alt={`صفحة ${page}`}
            custom={dir}
            initial={{ opacity: 0, x: dir * -120, rotate: dir * -2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: dir * 120, rotate: dir * 2 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x > 70) next();
              else if (info.offset.x < -70) prev();
            }}
            onClick={() => {
              setZoomLevel(1);
              setZoom(true);
            }}
            className="max-h-full max-w-full cursor-zoom-in rounded-lg shadow-2xl select-none"
            draggable={false}
          />
        </AnimatePresence>

        <button
          onClick={next}
          disabled={page === TOTAL}
          className="absolute right-0 top-1/2 -translate-y-1/2 rounded-l-2xl bg-forest/80 px-3 py-8 text-parchment hover:bg-gold hover:text-forest disabled:opacity-0 transition-all"
          aria-label="الصفحة التالية"
        >
          ‹
        </button>
        <button
          onClick={prev}
          disabled={page === 1}
          className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r-2xl bg-forest/80 px-3 py-8 text-parchment hover:bg-gold hover:text-forest disabled:opacity-0 transition-all"
          aria-label="الصفحة السابقة"
        >
          ›
        </button>
      </div>

      <footer className="flex items-center justify-center gap-4 bg-forest px-4 py-3 text-parchment">
        <button
          onClick={next}
          disabled={page === TOTAL}
          className="rounded-lg bg-gold px-5 py-2 font-bold text-forest hover:bg-gold-soft disabled:opacity-30 transition-colors"
        >
          التالي ‹
        </button>
        <span className="min-w-28 text-center text-sm text-parchment/80">
          صفحة {page} من {TOTAL}
        </span>
        <button
          onClick={prev}
          disabled={page === 1}
          className="rounded-lg border border-parchment/30 px-5 py-2 font-bold hover:bg-forest-soft disabled:opacity-30 transition-colors"
        >
          › السابق
        </button>
      </footer>

      <AnimatePresence>
        {thumbs && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-charcoal/90 p-4 overflow-y-auto"
            onClick={() => setThumbs(false)}
          >
            <h3 className="mb-4 text-center font-amiri text-2xl font-bold text-gold-soft">
              فهرس الصفحات
            </h3>
            <div
              className="mx-auto grid max-w-5xl grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-8"
              onClick={(e) => e.stopPropagation()}
            >
              {Array.from({ length: TOTAL }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => {
                    go(n, n > page ? 1 : -1);
                    setThumbs(false);
                  }}
                  className={`relative rounded-lg border-2 overflow-hidden transition-transform hover:scale-105 ${
                    n === page ? "border-gold scale-105" : "border-transparent"
                  }`}
                >
                  <img
                    src={thumbSrc(n)}
                    alt={`صفحة ${n}`}
                    loading="lazy"
                    className="w-full h-auto"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-forest/70 text-[10px] text-parchment py-0.5">
                    {n}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {zoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-charcoal/95 p-4"
            onClick={() => setZoom(false)}
          >
            <div className="mb-3 flex gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomLevel((z) => Math.min(3, z + 0.5));
                }}
                className="rounded-lg bg-gold px-4 py-2 font-bold text-forest"
              >
                +
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomLevel((z) => Math.max(1, z - 0.5));
                }}
                className="rounded-lg border border-parchment/40 px-4 py-2 font-bold text-parchment"
              >
                −
              </button>
            </div>
            <motion.img
              src={pageSrc(page)}
              alt={`صفحة ${page} مكبّرة`}
              initial={{ scale: 0.9 }}
              animate={{ scale: zoomLevel }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-lg shadow-2xl overflow-auto"
              draggable={false}
            />
            <p className="mt-3 text-sm text-parchment/60">اضغط في أي مكان للإغلاق</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
