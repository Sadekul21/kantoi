import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TechProfile from "@/components/tech/TechProfile";
import { isLocale } from "@/i18n/config";

export const metadata: Metadata = { title: "Agent profile · KANTOI! Tech City" };

// /en/tech/profile — stats, skills, badges and the Tech City leaderboard.
export default async function TechProfilePage({ params }: PageProps<"/[lang]/tech/profile">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <TechProfile locale={lang} />;
}
