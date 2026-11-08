"use client";

import { CheckCircle2, Lock, Hourglass } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import type { DistrictId, Tier } from "@/tech";
import { levelStates } from "@/tech/engine/progress";
import { levelPlay } from "@/tech/curriculum";
import type { TechProgress } from "@/tech/store";
import { getZoneUI } from "@/tech/zoneUi";
import { AgentAvatar } from "../Agent";
import MissionCard from "./MissionCard";

// Level 0–4 of one stage as a path. The agent stands on the first unfinished, unlocked level.
export default function ModuleMap({ locale, zone, tier, progress, accent }: { locale: Locale; zone: DistrictId; tier: Tier; progress: TechProgress | null; accent: string }) {
  const ui = getZoneUI(locale);
  const states = levelStates(zone, tier, progress);
  const here = states.findIndex((s) => s.unlocked && !s.comingSoon && !s.complete);

  return (
    <ol className="relative flex flex-col gap-4">
      <span className="absolute bottom-8 left-[27px] top-8 border-l-4 border-dashed border-line" aria-hidden="true" />
      {states.map((s, i) => {
        const { module } = s;
        const badge = s.complete ? (
          <CheckCircle2 size={26} className="text-white" />
        ) : s.comingSoon ? (
          <Hourglass size={20} className="text-muted" />
        ) : !s.unlocked ? (
          <Lock size={20} className="text-muted" />
        ) : (
          <span className="font-display text-xl font-extrabold text-white">{module.level}</span>
        );
        return (
          <li key={module.level} className="relative flex gap-4">
            <div className="relative shrink-0">
              <span
                className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 shadow ${s.complete ? "border-leaf bg-leaf" : s.unlocked && !s.comingSoon ? "border-white" : "border-line bg-page"}`}
                style={s.unlocked && !s.comingSoon && !s.complete ? { background: accent } : undefined}
              >
                {badge}
              </span>
              {i === here && (
                <span className="absolute -right-4 -top-8 z-20">
                  <AgentAvatar agent={progress?.agent} size={44} walking />
                </span>
              )}
            </div>
            <div className={`min-w-0 flex-1 rounded-[20px] border-2 bg-white p-4 ${i === here ? "border-orange shadow-lg" : "border-line"} ${s.comingSoon ? "border-dashed" : ""}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-page px-2 py-0.5 text-xs font-extrabold text-muted">
                  {ui.level} {module.level}
                </span>
                <h3 className="font-display text-lg font-extrabold leading-tight">{tr(module.title, locale)}</h3>
                <span className="ml-auto text-xs font-bold">
                  {s.comingSoon ? (
                    <span className="rounded-full bg-page px-2 py-1 text-muted">⏳ {ui.comingSoon}</span>
                  ) : s.complete ? (
                    <span className="rounded-full bg-leaf-soft px-2 py-1 text-leaf">✓ {ui.complete}</span>
                  ) : s.unlocked && s.done > 0 ? (
                    <span className="rounded-full bg-[#FFF4EC] px-2 py-1 text-orange-dark">
                      ◐ {ui.inProgress} · {s.done}/{module.missionIds.length}
                    </span>
                  ) : (
                    <span className="text-muted">
                      {s.done}/{module.missionIds.length} {ui.missions}
                    </span>
                  )}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-bold text-muted">{tr(levelPlay[module.level], locale)}</p>
              {module.units.length > 0 && (
                <div className="mt-2 flex flex-col gap-1.5">
                  {module.units.map((unit) => (
                    <details key={unit.code} className="group rounded-xl bg-page px-3 py-2">
                      <summary className="cursor-pointer list-none text-sm font-bold">
                        <span className="mr-1.5 font-mono text-xs text-muted">{unit.code}</span>
                        {tr(unit.title, locale)}
                        <span className="ml-1 text-xs font-semibold text-muted">· {unit.topics.length} {ui.topics.toLowerCase()} ▾</span>
                      </summary>
                      <div className="mt-2 flex flex-wrap gap-1.5" aria-label={ui.topics}>
                        {unit.topics.map((topic) => (
                          <span key={topic} className="rounded-full border border-line bg-white px-2 py-0.5 text-xs font-semibold text-body">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              )}
              {!s.comingSoon && (
                <div className="mt-3 flex flex-col gap-2">
                  {!s.unlocked && <p className="text-xs font-bold text-muted">🔒 {ui.locked}</p>}
                  {module.missionIds.map((id) => (
                    <MissionCard key={id} locale={locale} id={id} unlocked={s.unlocked} progress={progress} />
                  ))}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
