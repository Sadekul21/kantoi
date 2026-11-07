"use client";

import Link from "next/link";
import { useState } from "react";
import { Lock, Star } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { badgeName, getDistrict, missionsFor, tierPoints, tierXp, tiers, type DistrictId, type Tier } from "@/tech";
import { getTechUI } from "@/tech/ui";
import { useTechProgress } from "@/tech/store";

// One district: Explorer / Builder / Pro tabs, a mission trail and the badges.
export default function DistrictMap({ locale, districtId, startTier }: { locale: Locale; districtId: DistrictId; startTier: Tier }) {
  const ui = getTechUI(locale);
  const district = getDistrict(districtId)!;
  const progress = useTechProgress();
  const [tier, setTier] = useState<Tier>(startTier);
  const list = missionsFor(districtId, tier);
  const cyber = district.theme === "cyber";

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-white p-1">
        {tiers.map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={tier === item.id}
            onClick={() => setTier(item.id)}
            className={`flex flex-col items-center rounded-xl px-2 py-2.5 transition ${tier === item.id ? (cyber ? "bg-[#0B1F24] text-white" : "bg-teal text-white") : "text-body hover:bg-page"}`}
          >
            <span className="font-extrabold">
              {item.emoji} {tr(item.name, locale)}
            </span>
            <span className={`text-xs font-bold ${tier === item.id ? "text-white/80" : "text-muted"}`}>{tr(item.who, locale)}</span>
          </button>
        ))}
      </div>

      <ol className="relative flex flex-col gap-4">
        {list.map((mission, index) => {
          const done = progress?.done[mission.id];
          const open = index === 0 || Boolean(progress?.done[list[index - 1].id]) || Boolean(done);
          const body = (
            <div className={`flex items-center gap-4 rounded-[22px] border-2 bg-white p-4 transition ${open ? (done ? "border-leaf hover:shadow-lg" : "border-orange hover:-translate-y-0.5 hover:shadow-lg") : "border-line opacity-60"}`}>
              <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl ${cyber ? "bg-[#0B1F24]" : "bg-cyan-soft"}`} aria-hidden="true">
                {open ? mission.emoji : <Lock size={24} className={cyber ? "text-white" : "text-muted"} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs font-bold text-muted">
                  #{mission.ticket} · +{tierXp[mission.tier]} {ui.xp} · +{tierPoints[mission.tier]} pts
                </p>
                <p className="font-display text-lg font-extrabold leading-tight">{tr(mission.title, locale)}</p>
                <p className="line-clamp-2 text-sm text-body">{open ? tr(mission.brief, locale) : ui.locked}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                {done && (
                  <span className="flex" aria-label={`${done.stars} ${ui.stars}`}>
                    {[1, 2, 3].map((n) => (
                      <Star key={n} size={16} className={n <= done.stars ? "fill-sun text-sun" : "text-line"} />
                    ))}
                  </span>
                )}
                {open && <span className={`rounded-lg px-3 py-1.5 text-sm font-extrabold text-white ${done ? "bg-teal" : "bg-orange"}`}>{done ? ui.replay : ui.start}</span>}
              </div>
            </div>
          );
          return (
            <li key={mission.id}>
              {open ? (
                <Link href={`/${locale}/tech/${districtId}/${mission.id}`} aria-label={tr(mission.title, locale)}>
                  {body}
                </Link>
              ) : (
                <div aria-disabled="true">{body}</div>
              )}
            </li>
          );
        })}
      </ol>

      <section className="rounded-[22px] border border-line bg-white p-5">
        <h2 className="mb-3 font-display text-lg font-extrabold">{ui.badgesTitle}</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {tiers.map((item) => {
            const earned = missionsFor(districtId, item.id).every((m) => progress?.done[m.id]);
            return (
              <div key={item.id} className={`flex items-center gap-3 rounded-2xl p-3 ${earned ? "bg-sun/30" : "bg-page"}`}>
                <span className={`text-3xl ${earned ? "" : "grayscale opacity-40"}`} aria-hidden="true">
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
