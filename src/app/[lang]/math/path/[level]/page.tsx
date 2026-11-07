import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import LevelMap from "@/components/math/LevelMap";
import { levelStyle } from "@/components/math/styles";
import { isLocale, tr } from "@/i18n/config";
import { levelBySlug, levels } from "@/math";
import { getMathUI } from "@/math/ui";

export function generateStaticParams() {
  return levels.map((level) => ({ level: level.slug }));
}

// /en/math/path/intermediate — every topic for Form 1–3 as a level map.
export default async function LevelPathPage({ params }: PageProps<"/[lang]/math/path/[level]">) {
  const { lang, level: slug } = await params;
  const level = levelBySlug(slug);
  if (!isLocale(lang) || !level) notFound();
  const ui = getMathUI(lang);

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-8">
      <Link href={`/${lang}/math`} className="mb-5 inline-flex items-center gap-1 text-sm font-bold text-cyan hover:underline">
        <ChevronLeft size={16} /> {ui.backToLab}
      </Link>
      <div className="mb-6 flex items-center gap-4">
        <span className={`flex h-16 w-16 items-center justify-center rounded-2xl text-4xl ${levelStyle[level.id].soft}`} aria-hidden="true">
          {level.emoji}
        </span>
        <div>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{tr(level.name, lang)}</h1>
          <p className={`font-bold ${levelStyle[level.id].text}`}>{tr(level.years, lang)}</p>
        </div>
      </div>
      <LevelMap locale={lang} level={level.id} />
    </div>
  );
}
