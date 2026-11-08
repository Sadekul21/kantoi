"use client";

import Link from "next/link";
import { Lock, Star } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { getMission, tierXp } from "@/tech";
import { getLabMission } from "@/tech/missions";
import { getQuestLevel } from "@/tech/quest/levels";
import type { TechProgress } from "@/tech/store";
import { getTechUI } from "@/tech/ui";
import { getZoneUI } from "@/tech/zoneUi";

// One mission inside a module. Game missions (code labs) get a 🎮 tag.
export default function MissionCard({ locale, id, unlocked: levelOpen, progress }: { locale: Locale; id: string; unlocked: boolean; progress: TechProgress | null }) {
  const ui = getZoneUI(locale);
  const tui = getTechUI(locale);
  const lab = getLabMission(id);
  const quest = getQuestLevel(id);
  const classic = getMission(id);
  if (!lab && !classic && !quest) return null;
  const zone = lab ? lab.zone : quest ? quest.zone : classic!.district;
  const title = lab ? lab.title : quest ? quest.title : classic!.title;
  const brief = lab ? lab.story : quest ? quest.dialog[0] : classic!.brief;
  const emoji = lab ? lab.emoji : quest ? quest.emoji : classic!.emoji;
  const xp = lab ? lab.xp : quest ? quest.xp : tierXp[classic!.tier];
  const href = quest ? `/${locale}/tech/quest/${id}` : `/${locale}/tech/${zone}/${id}`;
  const done = progress?.done[id];
  const unlocked = levelOpen || Boolean(done); // finished missions can always be replayed

  const body = (
    <div className={`flex items-center gap-3 rounded-2xl border-2 bg-white p-3 transition ${unlocked ? (done ? "border-leaf/60 hover:shadow-md" : "border-line hover:-translate-y-0.5 hover:border-orange hover:shadow-md") : "border-line opacity-60"}`}>
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl ${done ? "bg-leaf-soft" : "bg-page"}`} aria-hidden="true">
        {unlocked ? emoji : <Lock size={20} className="text-muted" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-muted">
          {lab && <span className="rounded bg-[#EDE9FE] px-1.5 py-0.5 text-[#5B21B6]">🎮 {ui.game}</span>}
          {quest && <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[#92400E]">⚔️ Code Quest</span>}
          {classic && <span className="font-mono">#{classic.ticket}</span>}
          <span>+{xp} XP</span>
        </p>
        <p className="font-extrabold leading-tight">{tr(title, locale)}</p>
        <p className="line-clamp-1 text-xs text-body">{tr(brief, locale)}</p>
      </div>
      {done ? (
        <span className="flex shrink-0" aria-label={`${done.stars} ${tui.stars}`}>
          {[1, 2, 3].map((n) => (
            <Star key={n} size={14} className={n <= done.stars ? "fill-sun text-sun" : "text-line"} />
          ))}
        </span>
      ) : (
        unlocked && <span className="shrink-0 rounded-lg bg-orange px-3 py-1 text-sm font-extrabold text-white">{ui.play}</span>
      )}
    </div>
  );
  return unlocked ? (
    <Link href={href} aria-label={tr(title, locale)}>
      {body}
    </Link>
  ) : (
    <div aria-disabled="true">{body}</div>
  );
}
