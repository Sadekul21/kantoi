"use client";

import Link from "next/link";
import { useState } from "react";
import { Lock, Star, Trophy } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { badgeName, getDistrict, missionsFor, tierPoints, tierXp, tiers, type DistrictId, type Tier } from "@/tech";
import { getLabsUI } from "@/tech/labsUi";
import { getTechUI } from "@/tech/ui";
import { useTechProgress } from "@/tech/store";
import { AgentAvatar } from "./Agent";

const kindIcon: Record<string, string> = { robot: "🤖", bits: "💡", gates: "🔌", swap: "📶", search: "🔎", cipher: "🗝️", query: "🧮", spot: "🔍", sort: "🗂️", order: "🔢", fill: "⌨️", choice: "✅", input: "✏️" };

// One district: level tabs, then a trail of mission stops with your agent standing on the next one.
export default function DistrictMap({ locale, districtId, startTier }: { locale: Locale; districtId: DistrictId; startTier: Tier }) {
  const ui = getTechUI(locale);
  const labs = getLabsUI(locale);
  const district = getDistrict(districtId)!;
  const progress = useTechProgress();
  const [tier, setTier] = useState<Tier>(startTier);
  const list = missionsFor(districtId, tier);
  const currentIndex = list.findIndex((m) => !progress?.done[m.id]);
  const cleared = progress !== null && currentIndex === -1;
  const tabOn = district.theme === "data" ? "bg-teal text-white" : district.theme === "code" ? "bg-[#4C1D95] text-white" : "bg-[#0B1F24] text-white";

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-white p-1">
        {tiers.map((item) => {
          const all = missionsFor(districtId, item.id);
          const done = all.filter((m) => progress?.done[m.id]).length;
          return (
            <button key={item.id} role="tab" type="button" aria-selected={tier === item.id} onClick={() => setTier(item.id)} className={`flex flex-col items-center rounded-xl px-2 py-2.5 transition ${tier === item.id ? tabOn : "text-body hover:bg-page"}`}>
              <span className="font-extrabold">
                {item.emoji} {tr(item.name, locale)}
              </span>
              <span className={`text-xs font-bold ${tier === item.id ? "text-white/80" : "text-muted"}`}>
                {tr(item.who, locale)} · {done}/{all.length}
              </span>
            </button>
          );
        })}
      </div>

      <ol className="relative flex flex-col gap-5">
        <span className="absolute bottom-10 left-[38px] top-10 w-1 rounded-full border-l-4 border-dashed border-line" aria-hidden="true" />
        {list.map((mission, index) => {
          const done = progress?.done[mission.id];
          const open = index === 0 || Boolean(progress?.done[list[index - 1].id]) || Boolean(done);
          const here = index === currentIndex;
          const kinds = Array.from(new Set(mission.tasks.map((task) => task.kind)));
          const node = (
            <div className={`flex items-center gap-4 ${open ? "" : "opacity-60"}`}>
              <div className="relative shrink-0">
                <span
                  className={`relative z-10 flex h-[80px] w-[80px] items-center justify-center rounded-full border-4 text-4xl shadow-md transition ${
                    done ? "border-leaf bg-leaf-soft" : here ? "border-orange bg-white ring-8 ring-orange/20" : open ? "border-cyan bg-white" : "border-line bg-page"
                  }`}
                  aria-hidden="true"
                >
                  {open ? mission.emoji : <Lock size={26} className="text-muted" />}
                </span>
                {here && (
                  <span className="absolute -right-5 -top-9 z-20">
                    <AgentAvatar agent={progress?.agent} size={52} walking />
                  </span>
                )}
                {done && (
                  <span className="absolute -bottom-2 left-1/2 z-20 flex -translate-x-1/2 rounded-full bg-white px-1 shadow" aria-label={`${done.stars} ${ui.stars}`}>
                    {[1, 2, 3].map((n) => (
                      <Star key={n} size={13} className={n <= done.stars ? "fill-sun text-sun" : "text-line"} />
                    ))}
                  </span>
                )}
              </div>
              <div className={`min-w-0 flex-1 rounded-[20px] border-2 bg-white p-4 transition ${here ? "border-orange shadow-lg" : done ? "border-leaf/50" : "border-line"} ${open ? "hover:-translate-y-0.5 hover:shadow-lg" : ""}`}>
                <p className="font-mono text-[11px] font-bold text-muted">
                  #{mission.ticket} · +{tierXp[mission.tier]} {ui.xp} · +{tierPoints[mission.tier]} pts
                </p>
                <p className="font-display text-lg font-extrabold leading-tight">{tr(mission.title, locale)}</p>
                <p className="line-clamp-2 text-sm text-body">{open ? tr(mission.brief, locale) : ui.locked}</p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {kinds.map((k) => (
                    <span key={k} className="rounded-md bg-page px-1.5 py-0.5 text-xs" aria-hidden="true">
                      {kindIcon[k]}
                    </span>
                  ))}
                  {open && <span className={`ml-auto rounded-lg px-3 py-1 text-sm font-extrabold text-white ${done ? "bg-teal" : "bg-orange"}`}>{done ? ui.replay : here ? `${labs.next} →` : ui.start}</span>}
                </div>
              </div>
            </div>
          );
          return (
            <li key={mission.id}>
              {open ? (
                <Link href={`/${locale}/tech/${districtId}/${mission.id}`} aria-label={tr(mission.title, locale)}>
                  {node}
                </Link>
              ) : (
                <div aria-disabled="true">{node}</div>
              )}
            </li>
          );
        })}
        <li className="flex items-center gap-4">
          <span className={`relative z-10 flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-2xl border-4 ${cleared ? "border-sun bg-sun/30" : "border-line bg-page"}`}>
            {cleared ? <AgentAvatar agent={progress?.agent} size={60} /> : <Trophy size={30} className="text-muted" />}
          </span>
          <div className="min-w-0">
            <p className="font-display text-lg font-extrabold">{cleared ? `🏆 ${labs.allDone}` : tr(badgeName(district, tier), locale)}</p>
            <p className="text-sm text-body">{cleared ? tr(badgeName(district, tier), locale) : ui.badgeLocked}</p>
          </div>
        </li>
      </ol>

      <section className="rounded-[22px] border border-line bg-white p-5">
        <h2 className="mb-3 font-display text-lg font-extrabold">{ui.badgesTitle}</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {tiers.map((item) => {
            const earned = progress !== null && missionsFor(districtId, item.id).every((m) => progress.done[m.id]);
            return (
              <div key={item.id} className={`flex items-center gap-3 rounded-2xl p-3 ${earned ? "bg-sun/30" : "bg-page"}`}>
                <span className={`text-3xl ${earned ? "" : "opacity-40 grayscale"}`} aria-hidden="true">
                  {district.emoji}
                </span>
                <div>
                  <p className="text-sm font-extrabold">{tr(badgeName(district, item.id), locale)}</p>
                  <p className="text-xs text-body">{earned ? "✅" : ui.badgeLocked}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
