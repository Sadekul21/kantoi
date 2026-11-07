"use client";

import Link from "next/link";
import { tr, type Locale } from "@/i18n/config";
import { districts, missions, rankFor } from "@/tech";
import { getTechUI } from "@/tech/ui";
import { useTechProgress } from "@/tech/store";

// Agent card + the two districts with how far you've got in each.
export default function CityMap({ locale }: { locale: Locale }) {
  const ui = getTechUI(locale);
  const progress = useTechProgress();
  const xp = progress?.xp ?? 0;
  const { rank, next } = rankFor(xp);
  const doneCount = Object.keys(progress?.done ?? {}).length;
  const toNext = next ? Math.round(((xp - rank.xp) / (next.xp - rank.xp)) * 100) : 100;

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-wrap items-center gap-5 rounded-[24px] border border-line bg-white p-5">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal text-3xl" aria-hidden="true">
          🕶️
        </span>
        <div className="min-w-[200px] flex-1">
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{ui.agent}</p>
          <p className="font-display text-2xl font-extrabold">
            {ui.rank}: {tr(rank.name, locale)}
          </p>
          <div className="mt-2 h-2.5 rounded-full bg-line">
            <div className="h-2.5 rounded-full bg-gradient-to-r from-cyan to-mint" style={{ width: `${toNext}%` }} />
          </div>
          <p className="mt-1 text-sm font-semibold text-body">
            {xp} {ui.xp}
            {next ? ` · ${next.xp - xp} ${ui.nextRank}` : ""} · {doneCount}/{missions.length} {ui.missionsDone}
          </p>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        {districts.map((district) => {
          const list = missions.filter((m) => m.district === district.id);
          const done = list.filter((m) => progress?.done[m.id]).length;
          const cyber = district.theme === "cyber";
          return (
            <Link
              key={district.id}
              href={`/${locale}/tech/${district.id}`}
              className={`group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-[28px] p-6 transition hover:-translate-y-1 hover:shadow-2xl ${cyber ? "bg-[#0B1F24] text-white" : "bg-cyan-soft text-ink"}`}
            >
              {/* skyline */}
              <svg viewBox="0 0 400 120" className="pointer-events-none absolute bottom-0 left-0 w-full opacity-25" aria-hidden="true">
                <path d={cyber ? "M0 120V70h30V40h25v30h20V20h30v50h25V55h30v15h20V30h35v40h25V50h30v20h25V35h30v35h20V60h25v60z" : "M0 120V80h40l10-20 10 20h30V50h20v30h40V65h50v15h30V45h25v35h35V70h40v10h50v40z"} fill={cyber ? "#5EEAD4" : "#0E7490"} />
              </svg>
              <div className="relative">
                <span className="text-5xl" aria-hidden="true">
                  {district.emoji}
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold">{tr(district.name, locale)}</h2>
                <p className={`mt-2 max-w-sm text-[15px] leading-relaxed ${cyber ? "text-[#C8E6EA]" : "text-[#0B3B45]"}`}>{tr(district.tagline, locale)}</p>
              </div>
              <div className="relative mt-5 flex items-center justify-between gap-3">
                <span className={`rounded-full px-3 py-1 text-sm font-bold ${cyber ? "bg-white/10" : "bg-white"}`}>
                  {done}/{list.length} {ui.missions}
                </span>
                <span className="rounded-xl bg-orange px-5 py-2.5 font-extrabold text-white shadow-[0_4px_0_#C2410C] transition group-hover:translate-x-1">
                  {ui.enter} →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
