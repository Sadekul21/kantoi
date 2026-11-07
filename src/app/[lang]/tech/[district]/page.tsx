import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DistrictMap from "@/components/tech/DistrictMap";
import { isLocale, tr } from "@/i18n/config";
import { districts, getDistrict, type Tier } from "@/tech";
import { getTechUI } from "@/tech/ui";

export function generateStaticParams() {
  return districts.map((d) => ({ district: d.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/tech/[district]">): Promise<Metadata> {
  const { lang, district } = await params;
  const d = getDistrict(district);
  if (!isLocale(lang) || !d) return {};
  return { title: `${tr(d.name, lang)} · ${getTechUI(lang).name}` };
}

// /en/tech/cyber?tier=1
export default async function DistrictPage({ params, searchParams }: PageProps<"/[lang]/tech/[district]">) {
  const { lang, district: id } = await params;
  const { tier } = await searchParams;
  const district = getDistrict(id);
  if (!isLocale(lang) || !district) notFound();
  const ui = getTechUI(lang);
  const startTier = (["0", "1", "2"].includes(String(tier)) ? Number(tier) : 0) as Tier;

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-6">
      <Link href={`/${lang}/tech`} className="mb-4 inline-block text-sm font-bold text-cyan hover:underline">
        ← {ui.backToCity}
      </Link>
      <div className={`mb-6 rounded-[24px] p-6 ${district.theme === "cyber" ? "bg-[#0B1F24] text-white" : "bg-cyan-soft"}`}>
        <span className="text-5xl" aria-hidden="true">
          {district.emoji}
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{tr(district.name, lang)}</h1>
        <p className="mt-1 text-[15px] leading-relaxed opacity-90">{tr(district.tagline, lang)}</p>
        <p className="mt-3 text-sm font-bold opacity-80">
          👤 {district.boss.name} · {tr(district.boss.role, lang)}
        </p>
      </div>
      <DistrictMap key={startTier} locale={lang} districtId={district.id} startTier={startTier} />
    </div>
  );
}
