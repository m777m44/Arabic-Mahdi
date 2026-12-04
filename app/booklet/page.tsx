import type { Metadata } from "next";
import BookletStudy from "@/components/BookletStudy";

export const metadata: Metadata = {
  title: "ملزمة الأدب والنصوص — أقسام مرتبة",
};

export default function BookletPage() {
  return (
    <main className="min-h-screen">
      <BookletStudy />
    </main>
  );
}
