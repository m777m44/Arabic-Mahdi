import { notFound } from "next/navigation";
import QuizEngine from "@/components/QuizEngine";
import { topics } from "@/data/content";
import { getQuestions } from "@/data/questions";

export function generateStaticParams() {
  return topics.map((t) => ({ id: t.id }));
}

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const topic = topics.find((t) => t.id === id);
  if (!topic) notFound();
  const qs = getQuestions(id);
  return <QuizEngine questions={qs} title={`اختبار: ${topic.title}`} backHref={`/study/${id}`} />;
}
