import Link from "next/link";
import { notFound } from "next/navigation";
import Mascot from "@/components/brand/Mascot";
import DailyCard from "@/components/home/DailyCard";
import { isLocale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

// Today's case: one quick question that changes every day at midnight (Malaysia time).
export default async function DailyPage({ params }: PageProps<"/[lang]/daily">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUI(lang);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-6 px-4 py-10">
      <Mascot size={170} mood="wow" className="h-auto w-[150px]" />
      <h1 className="text-center font-display text-3xl font-extrabold">{ui.home.dailyTitle}</h1>
      <div className="w-full">
        <DailyCard locale={lang} />
      </div>
      <Link href={`/${lang}#cases`} className="font-bold text-cyan">
        {ui.home.ctaPlay} →
      </Link>
    </div>
  );
}
