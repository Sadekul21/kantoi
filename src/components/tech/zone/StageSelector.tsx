"use client";

import { tr, type Locale } from "@/i18n/config";
import { tiers, type DistrictId, type Tier } from "@/tech";
import { curriculum } from "@/tech/curriculum";
import type { TechProgress } from "@/tech/store";
import { districtStyle } from "@/tech/theme";

// Explorer (school) · Builder (college) · Pro (university & work). Any stage can be picked.
export default function StageSelector({ locale, zone, tier, progress, onChange }: { locale: Locale; zone: DistrictId; tier: Tier; progress: TechProgress | null; onChange: (t: Tier) => void }) {
  return (
    <div role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-white p-1">
      {tiers.map((item) => {
        const ids = curriculum[zone].find((s) => s.tier === item.id)!.levels.flatMap((l) => l.missionIds);
        const done = ids.filter((id) => progress?.done[id]).length;
        const on = tier === item.id;
        return (
          <button key={item.id} role="tab" type="button" aria-selected={on} onClick={() => onChange(item.id)} className={`flex flex-col items-center rounded-xl px-2 py-2.5 transition ${on ? districtStyle[zone].tab : "text-body hover:bg-page"}`}>
            <span className="font-extrabold">
              {item.emoji} {tr(item.name, locale)}
            </span>
            <span className={`text-center text-xs font-bold ${on ? "text-white/80" : "text-muted"}`}>
              {tr(item.who, locale)} · {done}/{ids.length}
            </span>
          </button>
        );
      })}
    </div>
  );
}
