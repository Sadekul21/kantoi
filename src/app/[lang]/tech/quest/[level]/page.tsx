import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuestPlayer from "@/components/tech/quest/QuestPlayer";
import { isLocale, tr } from "@/i18n/config";
import { getQuestLevel, questLevels } from "@/tech/quest/levels";
import { getQuestUI } from "@/tech/quest/ui";

export function generateStaticParams() {
  return questLevels.map((l) => ({ level: l.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/tech/quest/[level]">): Promise<Metadata> {
  const { lang, level } = await params;
  const l = getQuestLevel(level);
  if (!isLocale(lang) || !l) return {};
  return { title: `${tr(l.title, lang)} · ${getQuestUI(lang).name}` };
}

// /en/tech/quest/q-first-steps — write code, watch your hero play it out.
export default async function QuestLevelPage({ params }: PageProps<"/[lang]/tech/quest/[level]">) {
  const { lang, level } = await params;
  if (!isLocale(lang) || !getQuestLevel(level)) notFound();
  return <QuestPlayer key={level} locale={lang} levelId={level} />;
}
