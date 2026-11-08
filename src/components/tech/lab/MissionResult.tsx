"use client";

import Link from "next/link";
import { RotateCcw, Star } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import { tr, type Locale } from "@/i18n/config";
import type { LabMission } from "@/tech/missions";
import { getZoneUI } from "@/tech/zoneUi";
import Celebration from "../Celebration";

export type ResultSummary = { stars: number; xp: number; gained: number; coins: number; hints: number; hintPenalty: number; quizRight: number; quizPenalty: number; bonus: number; saved: boolean };

// The end screen: stars, XP breakdown, replay and next mission.
export default function MissionResult({ locale, mission, summary, nextHref, onReplay }: { locale: Locale; mission: LabMission; summary: ResultSummary; nextHref: string | null; onReplay: () => void }) {
  const ui = getZoneUI(locale);
  return (
    <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-[28px] border border-line bg-white p-6 text-center sm:p-8">
      <Celebration xp={summary.gained} coins={summary.coins} />
      <Mascot size={150} mood="wow" className="float-y h-auto w-[130px]" />
      <h2 className="font-display text-3xl font-extrabold">{ui.resultTitle}</h2>
      <p className="text-body">
        {mission.emoji} {tr(mission.title, locale)}
      </p>
      <div className="flex gap-1" aria-label={`${summary.stars}/3`}>
        {[1, 2, 3].map((n) => (
          <Star key={n} size={40} className={n <= summary.stars ? "fill-sun text-sun" : "text-line"} />
        ))}
      </div>
      <dl className="grid w-full max-w-md gap-2 text-left">
        <div className="flex justify-between rounded-xl bg-page px-4 py-2">
          <dt className="font-semibold">{ui.quizScore}</dt>
          <dd className="font-extrabold">
            {summary.quizRight}/{mission.quiz.length}
          </dd>
        </div>
        <div className="flex justify-between rounded-xl bg-page px-4 py-2">
          <dt className="font-semibold">
            {ui.hintPenalty} ({summary.hints})
          </dt>
          <dd className="font-extrabold text-orange-dark">−{summary.hintPenalty}</dd>
        </div>
        <div className="flex justify-between rounded-xl bg-page px-4 py-2">
          <dt className="font-semibold">{ui.quizPenalty}</dt>
          <dd className="font-extrabold text-orange-dark">−{summary.quizPenalty}</dd>
        </div>
        {summary.bonus > 0 && (
          <div className="flex justify-between rounded-xl bg-page px-4 py-2">
            <dt className="font-semibold">⭐ {ui.bonusXp}</dt>
            <dd className="font-extrabold text-leaf">+{summary.bonus}</dd>
          </div>
        )}
        <div className="flex justify-between rounded-xl bg-[#F5F3FF] px-4 py-3">
          <dt className="font-extrabold">{ui.xpEarned}</dt>
          <dd className="font-display text-2xl font-extrabold text-[#7C3AED]">+{summary.gained}</dd>
        </div>
      </dl>
      {summary.gained === 0 && <p className="max-w-md text-sm text-body">{ui.alreadyEarned}</p>}
      {summary.saved && <p className="text-sm font-bold text-leaf">✓ {ui.pointsSaved}</p>}
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onReplay} className="flex items-center gap-2 rounded-2xl border-2 border-line px-5 py-3 font-extrabold hover:bg-page">
          <RotateCcw size={18} /> {ui.replayMission}
        </button>
        <Link href={`/${locale}/tech/${mission.zone}?tier=${mission.stage}`} className="rounded-2xl border-2 border-line px-5 py-3 font-extrabold hover:bg-page">
          {ui.backToZone}
        </Link>
        {nextHref && (
          <Link href={nextHref} className="rounded-2xl bg-orange px-5 py-3 font-extrabold text-white shadow-[0_4px_0_#C2410C]">
            {ui.nextMission} →
          </Link>
        )}
      </div>
    </div>
  );
}
