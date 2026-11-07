import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MissionPlayer from "@/components/tech/MissionPlayer";
import { isLocale, tr } from "@/i18n/config";
import { getMission, missions } from "@/tech";
import { getTechUI } from "@/tech/ui";

export function generateStaticParams() {
  return missions.map((m) => ({ district: m.district, mission: m.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/tech/[district]/[mission]">): Promise<Metadata> {
  const { lang, mission: id } = await params;
  const mission = getMission(id);
  if (!isLocale(lang) || !mission) return {};
  return { title: `${tr(mission.title, lang)} · ${getTechUI(lang).name}` };
}

// /en/tech/cyber/phishing-patrol — anyone can play; no sign-in needed.
export default async function MissionPage({ params }: PageProps<"/[lang]/tech/[district]/[mission]">) {
  const { lang, district, mission: id } = await params;
  const mission = getMission(id);
  if (!isLocale(lang) || !mission || mission.district !== district) notFound();
  return <MissionPlayer key={id} locale={lang} missionId={id} />;
}
