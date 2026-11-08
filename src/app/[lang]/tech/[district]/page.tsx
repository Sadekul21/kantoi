import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ZoneLanding from "@/components/tech/zone/ZoneLanding";
import { isLocale, tr } from "@/i18n/config";
import { getDistrict, type Tier } from "@/tech";
import { getTechUI } from "@/tech/ui";
import { zones } from "@/tech/zones";

export function generateStaticParams() {
  return zones.map((z) => ({ district: z.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/tech/[district]">): Promise<Metadata> {
  const { lang, district } = await params;
  const d = getDistrict(district);
  if (!isLocale(lang) || !d) return {};
  return { title: `${tr(d.name, lang)} · ${getTechUI(lang).name}` };
}

// /en/tech/code?tier=1 — one zone: stages, modules (levels 0–4) and missions.
export default async function ZonePage({ params, searchParams }: PageProps<"/[lang]/tech/[district]">) {
  const { lang, district: id } = await params;
  const { tier } = await searchParams;
  const district = getDistrict(id);
  if (!isLocale(lang) || !district) notFound();
  const startTier = (["0", "1", "2"].includes(String(tier)) ? Number(tier) : 0) as Tier;
  return <ZoneLanding key={startTier} locale={lang} zoneId={district.id} startTier={startTier} />;
}
