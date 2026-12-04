import { Suspense } from "react";
import BookletQuiz from "@/components/BookletQuiz";

export default function BookletQuizPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen grid place-items-center text-forest font-bold">
          جاري تحميل الاختبار…
        </main>
      }
    >
      <BookletQuiz />
    </Suspense>
  );
}
