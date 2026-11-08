"use client";

import Link from "next/link";
import { useState } from "react";
import { Lock, Star } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { questLevels } from "@/tech/quest/levels";
import { getQuestUI } from "@/tech/quest/ui";
import { useTechProgress } from "@/tech/store";
import { getZone } from "@/tech/zones";
import { AgentAvatar } from "../Agent";

// Node positions on the 1000×560 story map, following the winding road.
const spots = [
  { x: 90, y: 470 },
  { x: 230, y: 380 },
  { x: 160, y: 250 },
  { x: 330, y: 160 },
  { x: 500, y: 250 },
  { x: 640, y: 400 },
  { x: 800, y: 330 },
  { x: 900, y: 170 },
];

// The Code Quest story map: levels unlock one after another along the road.
export default function QuestMap({ locale }: { locale: Locale }) {
  const ui = getQuestUI(locale);
  const progress = useTechProgress();
  const levels = [...questLevels].sort((a, b) => a.order - b.order);
  const open = (i: number) => i === 0 || Boolean(progress?.done[levels[i - 1].id]);
  const current = Math.max(
    0,
    levels.findIndex((l, i) => open(i) && !progress?.done[l.id]),
  );
  const allDone = progress !== null && levels.every((l) => progress.done[l.id]);
  const [picked, setPicked] = useState<number | null>(null);
  const sel = picked ?? (allDone ? levels.length - 1 : current);
  const level = levels[sel];
  const road = spots.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <div className="overflow-hidden rounded-[24px] border-4 border-[#3B2A1A] shadow-xl">
        <div className="relative aspect-[1000/560] w-full">
          <svg viewBox="0 0 1000 560" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <rect width="1000" height="560" fill="#6FB65F" />
            {/* mountains */}
            <path d="M560 0 L640 70 L700 20 L800 110 L880 40 L1000 120 V0 Z" fill="#8B9DA6" />
            <path d="M640 70 L660 52 L680 70 Z M880 40 L900 58 L920 40 Z" fill="#fff" opacity="0.8" />
            {/* river */}
            <path d="M0 120 Q160 160 260 90 T520 60 T700 140" stroke="#3E8ED0" strokeWidth="38" fill="none" strokeLinecap="round" />
            <path d="M0 120 Q160 160 260 90 T520 60 T700 140" stroke="#A5D8FF" strokeWidth="3" strokeDasharray="14 18" fill="none" className="quest-wave" />
            {/* forest */}
            {[
              [40, 300],
              [60, 340],
              [420, 420],
              [450, 470],
              [520, 520],
              [720, 520],
              [960, 470],
              [940, 300],
              [600, 170],
              [380, 300],
              [30, 520],
            ].map(([x, y], i) => (
              <g key={i}>
                <rect x={x - 4} y={y + 8} width="8" height="14" fill="#7C4A21" />
                <circle cx={x} cy={y} r="20" fill="#2F855A" />
                <circle cx={x - 7} cy={y - 6} r="10" fill="#48BB78" />
              </g>
            ))}
            {/* road */}
            <path d={road} stroke="#C9A36A" strokeWidth="30" fill="none" strokeLinejoin="round" strokeLinecap="round" />
            <path d={road} stroke="#E8CFA0" strokeWidth="4" strokeDasharray="12 14" fill="none" strokeLinejoin="round" />
            {/* castle at the end */}
            <g transform="translate(905 40)">
              <rect x="-40" y="20" width="80" height="60" fill="#9CA3AF" />
              <rect x="-50" y="0" width="22" height="80" fill="#6B7280" />
              <rect x="28" y="0" width="22" height="80" fill="#6B7280" />
              <path d="M-50 0 l11 -18 l11 18 Z M28 0 l11 -18 l11 18 Z" fill="#FF6B2C" />
              <rect x="-10" y="50" width="20" height="30" rx="10" fill="#374151" />
            </g>
          </svg>
          {levels.map((l, i) => {
            const done = progress?.done[l.id];
            const isOpen = open(i);
            const p = spots[i];
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setPicked(i)}
                aria-label={`${ui.level} ${l.order}: ${tr(l.title, locale)}${isOpen ? "" : ` (${ui.locked})`}`}
                aria-pressed={sel === i}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(p.x / 1000) * 100}%`, top: `${(p.y / 560) * 100}%` }}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-4 text-base font-extrabold shadow-lg transition sm:h-14 sm:w-14 sm:text-2xl ${
                    sel === i ? "scale-110 border-[#FFD23F]" : "border-white"
                  } ${done ? "bg-leaf" : isOpen ? "bg-orange" : "bg-[#78716C]"}`}
                >
                  {isOpen ? l.emoji : <Lock size={16} className="text-white" />}
                </span>
                {done && (
                  <span className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 rounded-full bg-white px-0.5 shadow">
                    {[1, 2, 3].map((n) => (
                      <Star key={n} size={10} className={n <= done.stars ? "fill-sun text-sun" : "text-line"} />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
          {progress && (
            <span className="pointer-events-none absolute -translate-x-1/2 -translate-y-[115%] transition-all duration-700" style={{ left: `${(spots[allDone ? levels.length - 1 : current].x / 1000) * 100}%`, top: `${(spots[allDone ? levels.length - 1 : current].y / 560) * 100}%` }}>
              <AgentAvatar agent={progress.agent} size={56} walking className="h-auto w-8 sm:w-14" />
            </span>
          )}
        </div>
      </div>

      <aside className="flex flex-col gap-3 rounded-[24px] border-4 border-[#3B2A1A] bg-[#FFFBEB] p-5">
        <p className="text-xs font-extrabold uppercase tracking-wide text-[#B45309]">
          {ui.level} {level.order} · {tr(getZone(level.zone)!.name, locale)}
        </p>
        <h2 className="font-display text-2xl font-extrabold leading-tight">
          {level.emoji} {tr(level.title, locale)}
        </h2>
        <p className="text-sm font-bold text-[#7C3AED]">
          {ui.concept}: {tr(level.concept, locale)}
        </p>
        <p className="text-sm leading-relaxed text-body">{tr(level.dialog[0], locale)}</p>
        <p className="text-sm font-extrabold text-orange-dark">+{level.xp} XP</p>
        {open(sel) ? (
          <Link href={`/${locale}/tech/quest/${level.id}`} className="rounded-2xl border-b-4 border-[#C2410C] bg-orange px-5 py-3 text-center font-display text-lg font-extrabold text-white hover:brightness-105">
            {progress?.done[level.id] ? ui.replay : ui.start} ▶
          </Link>
        ) : (
          <p className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-muted">🔒 {ui.locked}</p>
        )}
      </aside>
    </div>
  );
}
