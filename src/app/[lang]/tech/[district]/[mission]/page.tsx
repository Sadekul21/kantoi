import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MissionLayout from "@/components/tech/lab/MissionLayout";
import MissionPlayer from "@/components/tech/MissionPlayer";
import { isLocale, tr } from "@/i18n/config";
import { getMission, missions } from "@/tech";
import { getLabMission, labMissions } from "@/tech/missions";
import { getTechUI } from "@/tech/ui";

export function generateStaticParams() {
  return [...missions.map((m) => ({ district: m.district, mission: m.id })), ...labMissions.map((m) => ({ district: m.zone, mission: m.id }))];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/tech/[district]/[mission]">): Promise<Metadata> {
  const { lang, mission: id } = await params;
  const title = getLabMission(id)?.title ?? getMission(id)?.title;
  if (!isLocale(lang) || !title) return {};
  return { title: `${tr(title, lang)} · ${getTechUI(lang).name}` };
}

// /en/tech/code/escape-logic-lab — anyone can play; no sign-in needed.
export default async function MissionPage({ params }: PageProps<"/[lang]/tech/[district]/[mission]">) {
  const { lang, district, mission: id } = await params;
  if (!isLocale(lang)) notFound();
  const lab = getLabMission(id);
  if (lab) {
    if (lab.zone !== district) notFound();
    return <MissionLayout key={id} locale={lang} mission={lab} />;
  }
  const mission = getMission(id);
  if (!mission || mission.district !== district) notFound();
  return <MissionPlayer key={id} locale={lang} missionId={id} />;
}
