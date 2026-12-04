import { Suspense } from "react";
import BookReader from "@/components/BookReader";

export default function ReaderPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen grid place-items-center text-forest font-bold">
          جاري فتح الكتاب…
        </main>
      }
    >
      <BookReader />
    </Suspense>
  );
}
