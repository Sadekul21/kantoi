import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TopicLab from "@/components/math/TopicLab";
import { isLocale, tr } from "@/i18n/config";
import { fitLevel, getTopic, type Level } from "@/math";
import { getMathUI } from "@/math/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/math/topic/[id]">): Promise<Metadata> {
  const { lang, id } = await params;
  const topic = getTopic(id);
  if (!isLocale(lang) || !topic) return {};
  return { title: `${tr(topic.title, lang)} · ${getMathUI(lang).labName}` };
}

// /en/math/topic/fraction-add?level=2&path=1
export default async function TopicPage({ params, searchParams }: PageProps<"/[lang]/math/topic/[id]">) {
  const { lang, id } = await params;
  const query = await searchParams;
  const topic = getTopic(id);
  if (!isLocale(lang) || !topic) notFound();

  const asked = Number(query.level);
  const level = fitLevel(topic, (Number.isInteger(asked) && asked >= 0 && asked <= 4 ? asked : topic.levels[0]) as Level);
  const fromPath = query.path === "1";

  // The key makes React start fresh when the topic or level in the URL changes.
  return <TopicLab key={`${id}-${level}`} locale={lang} topicId={id} startLevel={level} fromPath={fromPath} />;
}
