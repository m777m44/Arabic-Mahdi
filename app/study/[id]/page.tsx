import { notFound } from "next/navigation";
import StudyMode from "@/components/StudyMode";
import { topics } from "@/data/content";

export function generateStaticParams() {
  return topics.map((t) => ({ id: t.id }));
}

export default async function StudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const topic = topics.find((t) => t.id === id);
  if (!topic) notFound();
  return <StudyMode topic={topic} />;
}
