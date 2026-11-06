"use client";

import { Bot, Crown, Flame, Heart, Lock, Newspaper, Search, ShieldCheck, Smartphone } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import { badges, type Badge } from "@/data/badges";
import { tr, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useProgress } from "@/lib/progress";
import { rankIndex, rankThresholds } from "@/lib/scoring";

const icons: Record<Badge["icon"], typeof Search> = {
  search: Search,
  bot: Bot,
  phone: Smartphone,
  news: Newspaper,
  flame: Flame,
  crown: Crown,
  shield: ShieldCheck,
  heart: Heart,
};

// Kantoi IQ, streak, rank and badges — read from the browser's saved progress.
export default function ProgressView({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const progress = useProgress();

  if (!progress) return <div className="h-96 animate-pulse rounded-3xl bg-white" />;

  const rank = rankIndex(progress.points);
  const nextLimit = rankThresholds[rank + 1];
  const percent = nextLimit ? Math.min(100, Math.round(((progress.points - rankThresholds[rank]) / (nextLimit - rankThresholds[rank])) * 100)) : 100;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-line bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">{ui.progress.iq}</p>
          <p className="mt-1 font-display text-4xl font-extrabold text-cyan">{progress.points}</p>
        </div>
        <div className="rounded-3xl border border-line bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">{ui.progress.streak}</p>
          <p className="mt-1 font-display text-4xl font-extrabold text-orange-dark">🔥 {progress.streak}</p>
        </div>
        <div className="rounded-3xl bg-teal p-5 text-white">
          <p className="text-xs font-bold uppercase tracking-wide text-[#C8E6EA]">{ui.progress.rank}</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-sun">{ui.progress.ranks[rank]}</p>
          <div className="mt-3 h-2 rounded-full bg-white/20">
            <div className="h-2 rounded-full bg-sun" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-3xl bg-white p-5">
        <Mascot size={110} mood={progress.points > 0 ? "wow" : "happy"} className="h-auto w-[90px] shrink-0" />
        <h2 className="font-display text-2xl font-extrabold">{ui.progress.badges}</h2>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {badges.map((badge) => {
          const earned = badge.earned(progress);
          const Icon = earned ? icons[badge.icon] : Lock;
          return (
            <div
              key={badge.id}
              className={`flex flex-col items-center gap-2 rounded-3xl border p-4 text-center ${
                earned ? "border-sun bg-[#FFFBEB]" : "border-line bg-white opacity-60"
              }`}
            >
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${earned ? "bg-sun text-ink" : "bg-page text-muted"}`}>
                <Icon size={26} />
              </span>
              <p className="font-extrabold">{tr(badge.title, locale)}</p>
              <p className="text-xs text-body">{earned ? tr(badge.description, locale) : `${ui.progress.locked} · ${tr(badge.description, locale)}`}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
