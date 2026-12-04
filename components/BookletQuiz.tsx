"use client";

import { useSearchParams } from "next/navigation";
import { questions, bookletTopicIds } from "@/data/questions";
import QuizEngine from "@/components/QuizEngine";

export default function BookletQuiz() {
  const params = useSearchParams();
  const topic = params.get("topic");
  const selected = bookletTopicIds.includes(topic ?? "")
    ? questions.filter((q) => q.topicId === topic)
    : bookletTopicIds.flatMap((id) => questions.filter((q) => q.topicId === id));

  return (
    <QuizEngine
      questions={selected}
      title={topic ? "اختبار قسم من الملزمة" : "اختبار الملزمة الشامل — الأدب والنصوص"}
      backHref="/booklet"
    />
  );
}
