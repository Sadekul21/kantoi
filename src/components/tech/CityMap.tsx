"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pencil } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { rankFor, type DistrictId } from "@/tech";
import { allMissionIds, zoneMissionIds } from "@/tech/engine/progress";
import { getZone, zones } from "@/tech/zones";
import { getLabsUI } from "@/tech/labsUi";
import { getTechUI } from "@/tech/ui";
import { useTechProgress } from "@/tech/store";
import { AgentAvatar, AgentCreator } from "./Agent";

const plaza = { x: 47, y: 64 };


function CityArt() {
  return (
    <svg viewBox="0 0 800 460" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123B44" />
          <stop offset="1" stopColor="#0B1F24" />
        </linearGradient>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#5EEAD4" strokeOpacity="0.07" />
        </pattern>
      </defs>
      <rect width="800" height="460" fill="url(#sky)" />
      <rect width="800" height="460" fill="url(#grid)" />
      {/* harbour water */}
      <path d="M430 400 Q520 380 600 395 T800 385 V460 H430 Z" fill="#0E7490" opacity="0.55" />
      <path d="M450 420 h40 M520 432 h30 M640 418 h50 M720 436 h40" stroke="#A5F3FC" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      {/* roads */}
      <path d="M160 285 Q300 300 376 296 Q470 292 616 205" stroke="#24505A" strokeWidth="34" fill="none" strokeLinecap="round" />
      <path d="M376 296 Q470 330 560 395" stroke="#24505A" strokeWidth="34" fill="none" strokeLinecap="round" />
      <path d="M160 285 Q300 300 376 296 Q470 292 616 205 M376 296 Q470 330 560 395" stroke="#FFD23F" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="10 12" fill="none" />
      <path d="M376 296 Q392 250 400 194 M376 296 Q300 384 236 398" stroke="#24505A" strokeWidth="30" fill="none" strokeLinecap="round" />
      <path d="M376 296 Q392 250 400 194 M376 296 Q300 384 236 398" stroke="#FFD23F" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="10 12" fill="none" />
      {/* plaza */}
      <ellipse cx="376" cy="296" rx="62" ry="26" fill="#1E3A40" stroke="#5EEAD4" strokeOpacity="0.4" strokeWidth="2" />
      <circle cx="376" cy="290" r="9" fill="#FF6B2C" />
      <rect x="373" y="250" width="6" height="40" fill="#5EEAD4" opacity="0.6" />

      {/* CODE CORE — circuit dome */}
      <g>
        <rect x="70" y="170" width="180" height="110" rx="10" fill="#4C1D95" />
        <path d="M60 175 Q160 60 260 175 Z" fill="#7C3AED" />
        <path d="M95 150 h30 v-20 h25 M200 150 h-20 v-28 M160 100 v40" stroke="#C4B5FD" strokeWidth="3" fill="none" />
        <circle cx="150" cy="130" r="5" fill="#FFD23F" />
        <circle cx="180" cy="122" r="4" fill="#FFD23F" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={88 + i * 40} y="195" width="26" height="18" rx="3" fill="#A78BFA" opacity="0.8" />
        ))}
        <rect x="140" y="236" width="40" height="44" rx="6" fill="#2E1065" />
        <text x="160" y="232" textAnchor="middle" fill="#EDE9FE" fontFamily="monospace" fontSize="13" fontWeight="bold">{"</>"}</text>
      </g>

      {/* CYBER FORT — castle with shield */}
      <g>
        <rect x="540" y="90" width="160" height="110" fill="#164E4A" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={540 + i * 28} y="76" width="18" height="16" fill="#164E4A" />
        ))}
        <rect x="520" y="60" width="34" height="140" fill="#0F3D3A" />
        <rect x="686" y="60" width="34" height="140" fill="#0F3D3A" />
        <path d="M520 60 l17 -24 l17 24 Z M686 60 l17 -24 l17 24 Z" fill="#FF6B2C" />
        <path d="M620 112 l26 10 v20 q0 22 -26 34 q-26 -12 -26 -34 v-20 Z" fill="#5EEAD4" />
        <path d="M610 142 l8 8 l16 -18" stroke="#0B1F24" strokeWidth="4" fill="none" />
        <rect x="604" y="168" width="32" height="32" rx="16" fill="#0B1F24" />
      </g>

      {/* DATA PORT — tower with bar chart + crane */}
      <g>
        <rect x="560" y="290" width="150" height="100" rx="8" fill="#0E7490" />
        <rect x="585" y="230" width="44" height="160" rx="6" fill="#155E75" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={640 + i * 18} y={350 - i * 22} width="12" height={30 + i * 22} rx="2" fill="#FFD23F" />
        ))}
        <path d="M720 390 V250 h60 M720 260 l50 40" stroke="#F97316" strokeWidth="6" fill="none" />
        <rect x="755" y="300" width="22" height="16" fill="#FF6B2C" />
        <rect x="598" y="250" width="18" height="10" fill="#A5F3FC" />
        <rect x="598" y="270" width="18" height="10" fill="#A5F3FC" />
        <rect x="620" y="360" width="30" height="30" rx="5" fill="#083344" />
      </g>

      {/* AI NEXUS — glass tower with a neural network */}
      <g>
        <rect x="352" y="48" width="96" height="140" rx="10" fill="#9D174D" />
        <rect x="362" y="58" width="76" height="80" rx="6" fill="#FBCFE8" opacity="0.2" />
        {[
          [374, 74],
          [374, 102],
          [374, 126],
          [400, 88],
          [400, 116],
          [426, 100],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="#F9A8D4" />
        ))}
        <path d="M374 74 L400 88 L426 100 M374 102 L400 88 M374 102 L400 116 L426 100 M374 126 L400 116" stroke="#FCE7F3" strokeWidth="1.5" opacity="0.8" />
        <line x1="400" y1="48" x2="400" y2="24" stroke="#F472B6" strokeWidth="4" />
        <circle cx="400" cy="20" r="6" fill="#FFD23F" />
        <rect x="384" y="156" width="32" height="32" rx="6" fill="#500724" />
      </g>

      {/* TECH HARBOR — warehouse of servers */}
      <g>
        <rect x="70" y="350" width="160" height="80" fill="#9A3412" />
        <path d="M60 352 L150 312 L240 352 Z" fill="#C2410C" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={84 + i * 26} y="364" width="18" height="40" rx="2" fill="#1C1917" />
            <circle cx={93 + i * 26} cy="372" r="2" fill="#4ADE80" />
            <circle cx={93 + i * 26} cy="382" r="2" fill="#FACC15" />
          </g>
        ))}
        <rect x="166" y="372" width="40" height="58" rx="4" fill="#431407" />
        <path d="M222 312 v-30 M214 290 h16" stroke="#FDBA74" strokeWidth="3" />
      </g>

      {/* trees */}
      {[
        [320, 440],
        [300, 215],
        [490, 175],
        [270, 120],
        [36, 300],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x - 3} y={y} width="6" height="16" fill="#3B2314" />
          <circle cx={x} cy={y - 4} r="14" fill="#15803D" />
        </g>
      ))}
    </svg>
  );
}

export default function CityMap({ locale }: { locale: Locale }) {
  const ui = getTechUI(locale);
  const labs = getLabsUI(locale);
  const router = useRouter();
  const progress = useTechProgress();
  const [editing, setEditing] = useState(false);
  const [walkTo, setWalkTo] = useState<DistrictId | null>(null);
  const xp = progress?.xp ?? 0;
  const { rank, next } = rankFor(xp);
  const doneCount = allMissionIds().filter((id) => progress?.done[id]).length;
  const toNext = next ? Math.round(((xp - rank.xp) / (next.xp - rank.xp)) * 100) : 100;
  const agent = progress?.agent;
  const pos = walkTo ? getZone(walkTo)!.door : plaza;

  function go(id: DistrictId) {
    if (walkTo) return;
    setWalkTo(id);
    window.setTimeout(() => router.push(`/${locale}/tech/${id}`), 950);
  }

  return (
    <div className="flex flex-col gap-6">
      {progress && (!agent || editing) ? (
        <AgentCreator locale={locale} initial={agent} onDone={() => setEditing(false)} />
      ) : (
        <section className="flex flex-wrap items-center gap-4 rounded-[24px] border border-line bg-white p-4 sm:p-5">
          <div className="rounded-2xl bg-gradient-to-b from-cyan-soft to-white p-1">
            <AgentAvatar agent={agent} size={72} />
          </div>
          <div className="min-w-[200px] flex-1">
            <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{ui.agent}</p>
            <p className="font-display text-2xl font-extrabold">
              {agent?.name ?? "Agent"} · <span className="text-cyan">{tr(rank.name, locale)}</span>
            </p>
            <div className="mt-2 h-2.5 rounded-full bg-line">
              <div className="h-2.5 rounded-full bg-gradient-to-r from-cyan to-mint" style={{ width: `${toNext}%` }} />
            </div>
            <p className="mt-1 text-sm font-semibold text-body">
              {xp} {ui.xp}
              {next ? ` · ${next.xp - xp} ${ui.nextRank}` : ""} · {doneCount}/{allMissionIds().length} {ui.missionsDone}
            </p>
          </div>
          {agent && (
            <button type="button" onClick={() => setEditing(true)} className="flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-sm font-bold hover:bg-page">
              <Pencil size={14} /> {labs.edit}
            </button>
          )}
        </section>
      )}

      {/* The walkable city */}
      <section className="overflow-hidden rounded-[28px] border-4 border-[#1E3A40] shadow-xl">
        <div className="flex items-center justify-between gap-2 bg-[#0B1F24] px-4 py-2 text-xs font-bold text-mint">
          <span>🗺️ {ui.name}</span>
          <span className="text-white/70">{labs.walkTo}</span>
        </div>
        <div className="relative aspect-[16/11] w-full sm:aspect-[16/9]">
          <CityArt />
          {zones.map((d) => {
            const ids = zoneMissionIds(d.id);
            const done = ids.filter((id) => progress?.done[id]).length;
            const total = ids.length;
            const door = d.door;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => go(d.id)}
                aria-label={`${tr(d.name, locale)} · ${done}/${total} ${ui.missions}`}
                className="group absolute -translate-x-1/2 -translate-y-full"
                style={{ left: `${door.x}%`, top: `${door.y - (d.id === "data" || d.id === "harbor" ? 16 : 14)}%` }}
              >
                <span className="flex flex-col items-center rounded-xl border-2 border-white/80 bg-white px-2 py-1 text-ink shadow-lg transition group-hover:-translate-y-1 group-hover:border-orange sm:px-3 sm:py-1.5">
                  <span className="whitespace-nowrap font-display text-[11px] font-extrabold sm:text-base">
                    {d.emoji} {tr(d.name, locale)}
                  </span>
                  <span className="text-[10px] font-bold text-muted sm:text-xs">
                    {done}/{total}
                  </span>
                </span>
              </button>
            );
          })}
          <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-[88%] transition-all duration-[900ms] ease-in-out" style={{ left: `${pos.x}%`, top: `${pos.y}%` }}>
            <AgentAvatar agent={agent} size={64} walking={walkTo !== null} className="h-auto w-10 sm:w-16" />
            {!walkTo && <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full bg-orange px-2 py-0.5 text-[10px] font-extrabold text-white sm:text-xs">{labs.youAreHere}</span>}
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {zones.map((zone) => {
          const ids = zoneMissionIds(zone.id);
          const done = ids.filter((id) => progress?.done[id]).length;
          return (
            <Link key={zone.id} href={`/${locale}/tech/${zone.id}`} className={`group flex flex-col justify-between gap-4 rounded-[24px] p-5 transition hover:-translate-y-1 hover:shadow-xl ${zone.colors.card}`}>
              <div>
                <span className="text-4xl" aria-hidden="true">
                  {zone.emoji}
                </span>
                <p className={`mt-2 text-xs font-extrabold uppercase tracking-wide ${zone.colors.soft}`}>{tr(zone.domain, locale)}</p>
                <h2 className="font-display text-2xl font-extrabold">{tr(zone.name, locale)}</h2>
                <p className={`mt-1 text-sm leading-relaxed ${zone.colors.soft}`}>{tr(zone.tagline, locale)}</p>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold ring-1 ring-current/20">
                  {done}/{ids.length} {ui.missions}
                </span>
                <span className="rounded-xl bg-orange px-4 py-2 font-extrabold text-white shadow-[0_4px_0_#C2410C] transition group-hover:translate-x-1">{ui.enter} →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
