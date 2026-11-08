"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pencil, Trophy } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { rankFor, type DistrictId } from "@/tech";
import { allMissionIds, zoneMissionIds } from "@/tech/engine/progress";
import { getZone, zones } from "@/tech/zones";
import { getLabsUI } from "@/tech/labsUi";
import { getTechUI } from "@/tech/ui";
import { useTechProgress } from "@/tech/store";
import { AgentAvatar, AgentCreator } from "./Agent";
import ZoneIcon from "./ZoneIcon";

const plaza = { x: 50, y: 66 }; // the square in front of the central tower

// Where each district's name sits on the city image (for the progress chip under it).
const labelAt: Record<DistrictId, { x: number; y: number }> = { code: { x: 17, y: 47 }, cyber: { x: 35, y: 40 }, data: { x: 68.5, y: 45 }, ai: { x: 30, y: 72.5 }, harbor: { x: 80, y: 75.5 } };
// The painted signboards on the city image (percent box + tilt). In BM and 中文 we cover them with a translated sign.
const signAt: Record<DistrictId, { x: number; y: number; w: number; h: number; rot: number }> = {
  code: { x: 10.3, y: 34.2, w: 13, h: 10.6, rot: -3 },
  cyber: { x: 30.2, y: 29.8, w: 10.1, h: 7.6, rot: 0 },
  data: { x: 62.7, y: 33.6, w: 11.6, h: 9.6, rot: 0 },
  ai: { x: 23.6, y: 59.6, w: 12.6, h: 14, rot: -6 },
  harbor: { x: 73.7, y: 64.1, w: 13, h: 11, rot: 0 },
};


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
              {next ? ` · ${next.xp - xp} ${ui.nextRank}` : ""} · {doneCount}/{allMissionIds().length} {ui.missionsDone} · 🪙 {progress?.coins ?? 0}
            </p>
          </div>
          <Link href={`/${locale}/tech/profile`} className="flex items-center gap-1.5 rounded-xl bg-ink px-3 py-2 text-sm font-bold text-white hover:brightness-110">
            <Trophy size={14} /> {ui.profileLink}
          </Link>
          {agent && (
            <button type="button" onClick={() => setEditing(true)} className="flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-sm font-bold hover:bg-page">
              <Pencil size={14} /> {labs.edit}
            </button>
          )}
        </section>
      )}

      {/* The walkable city: real city art with clickable districts */}
      <section className="overflow-hidden rounded-[28px] border-4 border-[#1E3A8A] bg-[#0B1A33] shadow-2xl">
        <div className="relative aspect-[1672/941] w-full [container-type:inline-size]">
          <Image src="/tech/city.webp" alt={ui.name} fill priority sizes="(max-width: 1200px) 100vw, 1150px" className="object-cover" />
          {locale !== "en" && (
            <p className="pointer-events-none absolute left-[64.8%] right-[2.2%] top-[3%] rounded-lg bg-[#1D4ED8] py-[0.7cqw] text-center font-display font-extrabold text-white shadow" style={{ fontSize: "1.9cqw" }}>
              {ui.motto}
            </p>
          )}
          {locale !== "en" &&
            zones.map((d) => {
              const g = signAt[d.id];
              const name = tr(d.name, locale);
              // CJK names don't wrap nicely, so shrink them to fit one line.
              const size = locale === "zh" ? Math.min(1.75, (g.w * 0.85) / name.length) : 1.75;
              return (
                <span
                  key={`sign-${d.id}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute flex flex-col items-center justify-center rounded-[1cqw] border-[0.25cqw] bg-[#0B1A33]/95 text-center leading-tight text-white"
                  style={{ left: `${g.x}%`, top: `${g.y}%`, width: `${g.w}%`, height: `${g.h}%`, transform: `rotate(${g.rot}deg)`, borderColor: d.colors.accent, boxShadow: `0 0 1.4cqw ${d.colors.accent}` }}
                >
                  <span className="font-display font-extrabold" style={{ fontSize: `${size}cqw` }}>{name}</span>
                  <span className="font-semibold opacity-85" style={{ fontSize: "0.95cqw" }}>{tr(d.domain, locale)}</span>
                </span>
              );
            })}
          {zones.map((d) => {
            const ids = zoneMissionIds(d.id);
            const done = ids.filter((id) => progress?.done[id]).length;
            const h = d.hotspot;
            const chip = labelAt[d.id];
            return (
              <div key={d.id}>
                <button
                  type="button"
                  onClick={() => go(d.id)}
                  aria-label={`${tr(d.name, locale)} · ${tr(d.domain, locale)} · ${done}/${ids.length} ${ui.missions}`}
                  className="absolute rounded-[18px] outline-none transition hover:bg-white/10 hover:ring-4 hover:ring-white/70 focus-visible:bg-white/10 focus-visible:ring-4 focus-visible:ring-[#FFD23F]"
                  style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%`, height: `${h.h}%` }}
                />
                <span className="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap rounded-full border border-white/60 bg-[#0B1A33]/85 px-1.5 py-0.5 text-[8px] font-extrabold text-white shadow sm:px-2.5 sm:text-xs" style={{ left: `${chip.x}%`, top: `${chip.y}%` }}>
                  {done}/{ids.length}
                </span>
              </div>
            );
          })}
          <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-[88%] transition-all duration-[900ms] ease-in-out" style={{ left: `${pos.x}%`, top: `${pos.y}%` }}>
            <AgentAvatar agent={agent} size={64} walking={walkTo !== null} className="h-auto w-9 drop-shadow-lg sm:w-16" />
            {!walkTo && <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full bg-orange px-2 py-0.5 text-[9px] font-extrabold text-white sm:text-xs">{labs.youAreHere}</span>}
          </div>
          <p className="pointer-events-none absolute bottom-2 left-1/2 hidden -translate-x-1/2 rounded-full bg-[#0B1A33]/80 px-3 py-1 text-xs font-bold text-white sm:block">{labs.walkTo}</p>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {zones.map((zone) => {
          const ids = zoneMissionIds(zone.id);
          const done = ids.filter((id) => progress?.done[id]).length;
          return (
            <Link key={zone.id} href={`/${locale}/tech/${zone.id}`} className={`group flex flex-col justify-between gap-4 overflow-hidden rounded-[24px] p-5 transition hover:-translate-y-1 hover:shadow-xl ${zone.colors.card}`}>
              <div>
                <div className="relative -mx-5 -mt-5 mb-3 h-28 overflow-hidden">
                  <Image src={zone.banner} alt="" fill sizes="(max-width: 640px) 100vw, 380px" className="object-cover object-top transition duration-500 group-hover:scale-105" />
                  <span className="absolute bottom-2 left-4 flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-white/70 bg-black/40 backdrop-blur">
                    <ZoneIcon zone={zone.id} size={24} className="text-white" />
                  </span>
                </div>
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
