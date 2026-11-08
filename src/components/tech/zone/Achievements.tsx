"use client";

import { tr, type Locale } from "@/i18n/config";
import { badges } from "@/tech/engine/progress";
import type { TechProgress } from "@/tech/store";
import type { DistrictId } from "@/tech";
import { getZoneUI } from "@/tech/zoneUi";

export default function Achievements({ locale, progress, zone }: { locale: Locale; progress: TechProgress | null; zone?: DistrictId }) {
  const ui = getZoneUI(locale);
  const list = badges(progress, zone);
  return (
    <section className="rounded-[22px] border border-line bg-white p-5">
      <h2 className="mb-3 font-display text-lg font-extrabold">🏅 {ui.achievements}</h2>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((b) => (
          <li key={b.id} className={`flex items-center gap-3 rounded-2xl p-3 ${b.earned ? "bg-sun/30" : "bg-page"}`}>
            <span className={`text-2xl ${b.earned ? "" : "opacity-40 grayscale"}`} aria-hidden="true">
              {b.emoji}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-extrabold">{tr(b.name, locale)}</p>
              <p className="text-xs text-body">{b.earned ? `✅ ${ui.earned}` : tr(b.how, locale)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
