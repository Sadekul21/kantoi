import { notFound } from "next/navigation";
import AiBohongGame from "@/components/game/AiBohongGame";
import ScamHunterGame from "@/components/game/ScamHunterGame";
import FaktaAutaGame from "@/components/game/FaktaAutaGame";
import { isLocale } from "@/i18n/config";

const games = ["ai-bohong", "scam-hunter", "fakta-auta"];

export function generateStaticParams() {
  return games.map((game) => ({ game }));
}

// /en/play/ai-bohong, /ms/play/scam-hunter, /zh/play/fakta-auta …
export default async function PlayPage({ params }: PageProps<"/[lang]/play/[game]">) {
  const { lang, game } = await params;
  if (!isLocale(lang)) notFound();

  if (game === "ai-bohong") return <AiBohongGame locale={lang} />;
  if (game === "scam-hunter") return <ScamHunterGame locale={lang} />;
  if (game === "fakta-auta") return <FaktaAutaGame locale={lang} />;
  notFound();
}
