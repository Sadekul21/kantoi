import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QuestMap from "@/components/tech/quest/QuestMap";
import { isLocale } from "@/i18n/config";
import { getQuestUI } from "@/tech/quest/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/tech/quest">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const ui = getQuestUI(lang);
  return { title: `${ui.name}: ${ui.tagline} · KANTOI!`, description: ui.story };
}

// /en/tech/quest — Code Quest story map.
export default async function QuestPage({ params }: PageProps<"/[lang]/tech/quest">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getQuestUI(lang);
  return (
    <div className="mx-auto max-w-7xl px-3 pb-16 pt-5 sm:px-4">
      <Link href={`/${lang}/tech`} className="mb-3 inline-block text-sm font-bold text-cyan hover:underline">
        ← {ui.backToCity}
      </Link>
      <header className="mb-4 rounded-[24px] border-4 border-[#3B2A1A] bg-gradient-to-r from-[#2A1B10] to-[#4A3423] p-5 text-white shadow-xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFD23F]">⚔️ {ui.storyMode}</p>
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
          {ui.name}: <span className="text-[#FF8A4C]">{ui.tagline}</span>
        </h1>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#FDE68A]">{ui.story}</p>
      </header>
      <QuestMap locale={lang} />
    </div>
  );
}
