"use client";

import { tr, type Locale } from "@/i18n/config";
import { levels, tierLevel, tiers, type Level, type Tier, type Topic } from "@/math";
import { getMathUI } from "@/math/ui";

const tierStyle: Record<Tier, { on: string; dot: string }> = {
  easy: { on: "bg-leaf text-white", dot: "bg-leaf" },
  medium: { on: "bg-orange text-white", dot: "bg-orange" },
  hard: { on: "bg-berry text-white", dot: "bg-berry" },
};

// Easy → Medium → Hard switch, with a one-line note about what each step means.
export default function TierTabs({ locale, topic, classLevel, tier, onChange }: { locale: Locale; topic: Topic; classLevel: Level; tier: Tier; onChange: (tier: Tier) => void }) {
  const ui = getMathUI(locale);
  const notes: Record<Tier, string> = { easy: ui.easyNote, medium: ui.mediumNote, hard: ui.hardNote };

  return (
    <div className="flex flex-col gap-2">
      <div role="tablist" aria-label={`${ui.easy} / ${ui.medium} / ${ui.hard}`} className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-white p-1">
        {tiers.map((item, index) => (
          <button
            key={item}
            role="tab"
            type="button"
            aria-selected={tier === item}
            onClick={() => onChange(item)}
            className={`flex flex-col items-center rounded-xl px-2 py-2 font-extrabold transition ${tier === item ? tierStyle[item].on : "text-body hover:bg-page"}`}
          >
            <span className="text-sm sm:text-base">
              {index + 1}. {ui[item]}
            </span>
            <span className={`text-[11px] font-bold ${tier === item ? "text-white/85" : "text-muted"}`}>{tr(levels[tierLevel(topic, classLevel, item)].short, locale)}</span>
          </button>
        ))}
      </div>
      <p className="flex items-center gap-2 px-1 text-sm font-semibold text-body">
        <span className={`h-2.5 w-2.5 rounded-full ${tierStyle[tier].dot}`} /> {notes[tier]}
      </p>
    </div>
  );
}
