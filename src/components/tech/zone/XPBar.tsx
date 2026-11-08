"use client";

import { Flame } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { rankFor } from "@/tech";
import { currentStreak } from "@/tech/engine/progress";
import type { TechProgress } from "@/tech/store";
import { getTechUI } from "@/tech/ui";
import { getZoneUI } from "@/tech/zoneUi";

// Rank, XP towards the next rank, and the daily streak.
export default function XPBar({ locale, progress }: { locale: Locale; progress: TechProgress | null }) {
  const ui = getTechUI(locale);
  const zui = getZoneUI(locale);
  const xp = progress?.xp ?? 0;
  const { rank, next } = rankFor(xp);
  const pct = next ? Math.round(((xp - rank.xp) / (next.xp - rank.xp)) * 100) : 100;
  const streak = currentStreak(progress);
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-[20px] border border-line bg-white p-4">
      <div className="min-w-[180px] flex-1">
        <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{zui.yourProgress}</p>
        <p className="font-display text-lg font-extrabold">
          {tr(rank.name, locale)} · <span className="text-cyan">{xp} XP</span>
        </p>
        <div className="mt-1.5 h-2.5 rounded-full bg-line" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-2.5 rounded-full bg-gradient-to-r from-cyan to-mint" style={{ width: `${pct}%` }} />
        </div>
        {next && (
          <p className="mt-1 text-xs font-semibold text-body">
            {next.xp - xp} {ui.nextRank}
          </p>
        )}
      </div>
      <div className={`flex items-center gap-2 rounded-2xl px-4 py-2 ${streak ? "bg-[#FFF4EC] text-orange-dark" : "bg-page text-muted"}`}>
        <Flame size={22} className={streak ? "fill-orange text-orange" : ""} />
        <span className="font-display text-xl font-extrabold">{streak}</span>
        <span className="text-xs font-bold">{zui.dayStreak}</span>
      </div>
    </div>
  );
}
