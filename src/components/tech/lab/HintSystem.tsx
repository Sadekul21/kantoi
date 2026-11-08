"use client";

import { Lightbulb } from "lucide-react";
import { tr, type Locale, type Text } from "@/i18n/config";
import { HINT_COST } from "@/tech/missions";
import { getZoneUI } from "@/tech/zoneUi";

// Progressive hints: each click reveals one more, and each costs a little XP.
export default function HintSystem({ locale, hints, shown, onReveal }: { locale: Locale; hints: Text[]; shown: number; onReveal: () => void }) {
  const ui = getZoneUI(locale);
  return (
    <div className="flex flex-col gap-2">
      {hints.slice(0, shown).map((hint, i) => (
        <p key={i} className="flex gap-2 whitespace-pre-line rounded-xl border border-sun bg-[#FFFBEB] p-3 text-sm">
          <Lightbulb size={16} className="mt-0.5 shrink-0 text-orange-dark" />
          <span>
            <b>{i + 1}.</b> {tr(hint, locale)}
          </span>
        </p>
      ))}
      {shown < hints.length ? (
        <button type="button" onClick={onReveal} className="flex items-center justify-center gap-2 rounded-xl border-2 border-sun bg-white px-3 py-2 text-sm font-bold hover:bg-[#FFFBEB]">
          <Lightbulb size={16} /> {ui.hint} ({shown + 1}/{hints.length}) <span className="text-orange-dark">{ui.hintCost(HINT_COST)}</span>
        </button>
      ) : (
        <p className="text-xs text-muted">{ui.noMoreHints}</p>
      )}
    </div>
  );
}
