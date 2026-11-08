"use client";

import Link from "next/link";
import { CheckCircle2, Play, RotateCcw, ShieldCheck, Star } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { tiers } from "@/tech";
import { getLabMission } from "@/tech/missions";
import { getShieldUI, shieldPath } from "@/tech/shieldUi";
import { useTechProgress } from "@/tech/store";

// The Shield Defense mission path, styled like a night-time command centre.
export default function ShieldHub({ locale }: { locale: Locale }) {
  const ui = getShieldUI(locale);
  const progress = useTechProgress();
  return (
    <ol className="relative flex flex-col gap-4">
      <span className="absolute bottom-10 left-[29px] top-10 border-l-4 border-dashed border-[#155E75]" aria-hidden="true" />
      {shieldPath.map(({ id, concept }, i) => {
        const m = getLabMission(id)!;
        const done = progress?.done[id];
        return (
          <li key={id} className="relative flex gap-4">
            <span className={`z-10 flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-full border-4 font-display text-2xl font-extrabold ${done ? "border-[#4ADE80] bg-[#14532D] text-white" : "border-[#22D3EE] bg-[#071226] text-[#67E8F9] shadow-[0_0_18px_rgba(34,211,238,0.45)]"}`}>
              {done ? <CheckCircle2 size={28} /> : i + 1}
            </span>
            <Link href={`/${locale}/tech/cyber/${id}`} className="group flex flex-1 flex-wrap items-center gap-4 rounded-[22px] border border-[#155E75] bg-[#0B1E3B] p-4 text-[#CFFAFE] transition hover:-translate-y-0.5 hover:border-[#22D3EE] hover:shadow-[0_0_24px_rgba(34,211,238,0.25)]">
              <span className="text-4xl" aria-hidden="true">
                {m.emoji}
              </span>
              <div className="min-w-[200px] flex-1">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#67E8F9]">
                  {tr(tiers[m.stage].name, locale)} · {"⚡".repeat(m.difficulty)} · +{m.xp} XP
                </p>
                <p className="font-display text-xl font-extrabold text-white">{tr(m.title, locale)}</p>
                <p className="mt-0.5 text-sm text-[#A5F3FC]">
                  {ui.learn}: <span className="font-mono">{tr(concept, locale)}</span>
                </p>
                {done && (
                  <p className="mt-1 flex gap-0.5" aria-label={`${done.stars}/3`}>
                    {[1, 2, 3].map((n) => (
                      <Star key={n} size={16} className={n <= done.stars ? "fill-[#FFD23F] text-[#FFD23F]" : "text-[#155E75]"} />
                    ))}
                  </p>
                )}
              </div>
              <span className="flex items-center gap-1.5 rounded-xl bg-gradient-to-b from-[#22D3EE] to-[#0891B2] px-4 py-2.5 font-display font-extrabold text-[#04121F] shadow-[0_3px_0_#155E75] transition group-hover:translate-x-1">
                {done ? <RotateCcw size={16} /> : <Play size={16} fill="currentColor" />} {done ? ui.replay : ui.start}
              </span>
            </Link>
          </li>
        );
      })}
      <li className="ml-[78px] flex items-center gap-2 text-xs font-semibold text-[#7DD3FC]">
        <ShieldCheck size={14} /> {ui.safe}
      </li>
    </ol>
  );
}
