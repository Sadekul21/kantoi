import { notFound } from "next/navigation";
import LeagueBoard from "@/components/LeagueBoard";
import { isLocale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

export default async function LeaguePage({ params }: PageProps<"/[lang]/league">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUI(lang);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{ui.league.title}</h1>
      <p className="mb-6 mt-1 font-semibold text-body">{ui.league.subtitle}</p>
      <LeagueBoard locale={lang} />
    </div>
  );
}
