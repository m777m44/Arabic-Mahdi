import QuizEngine from "@/components/QuizEngine";
import { questions } from "@/data/questions";

export default function ExamPage() {
  return (
    <QuizEngine
      questions={questions}
      title="الامتحان الشامل — جميع المحاور"
      backHref="/"
    />
  );
}
