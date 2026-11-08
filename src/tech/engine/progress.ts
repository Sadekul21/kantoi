import type { Text } from "@/i18n/config";
import { curriculum, type Module } from "../curriculum";
import { saveMission, dayKey, type TechProgress } from "../store";
import type { DistrictId, Tier } from "../types";
import { zones } from "../zones";

// Progress rules for Tech City. The browser store (store.ts) sits behind this small
// interface so a server-backed store can replace it later without touching the UI.

export interface ProgressStore {
  complete(missionId: string, result: { stars: number; xp: number; points: number }): number; // returns XP gained
}
export const localStore: ProgressStore = { complete: (id, r) => saveMission(id, r.stars, { xp: r.xp, points: r.points }) };

export type LevelState = { module: Module; unlocked: boolean; complete: boolean; comingSoon: boolean; done: number };

// Level 0 of every stage is always open. Level N opens once the nearest earlier level that has
// missions has at least one cleared, so no stage is ever fully locked. Empty ("coming soon")
// levels never block the path.
export function levelStates(zone: DistrictId, tier: Tier, progress: TechProgress | null): LevelState[] {
  const stage = curriculum[zone].find((s) => s.tier === tier)!;
  let open = true;
  return stage.levels.map((module) => {
    const done = module.missionIds.filter((id) => progress?.done[id]).length;
    const empty = module.missionIds.length === 0;
    const state = { module, unlocked: module.level === 0 || open, complete: !empty && done === module.missionIds.length, comingSoon: empty, done };
    if (!empty) open = state.unlocked && done > 0;
    return state;
  });
}

export const zoneMissionIds = (zone: DistrictId) => curriculum[zone].flatMap((s) => s.levels.flatMap((l) => l.missionIds));
export const allMissionIds = () => zones.flatMap((z) => zoneMissionIds(z.id));

export function currentStreak(progress: TechProgress | null) {
  const s = progress?.streak;
  if (!s) return 0;
  const yesterday = dayKey(new Date(Date.now() - 864e5));
  return s.day === dayKey() || s.day === yesterday ? s.count : 0;
}

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });
export type Badge = { id: string; emoji: string; name: Text; how: Text; earned: boolean };

// Badges are worked out from real progress — nothing is stored that could drift.
export function badges(progress: TechProgress | null, zone?: DistrictId): Badge[] {
  const doneIds = Object.keys(progress?.done ?? {});
  const tierNames = [t("Explorer", "Peneroka", "探索者"), t("Builder", "Pembina", "建造者"), t("Pro", "Pro", "专业")];
  const list: Badge[] = [
    { id: "first", emoji: "🚀", name: t("First Mission", "Misi Pertama", "第一个任务"), how: t("Finish any mission", "Selesaikan mana-mana misi", "完成任意任务"), earned: doneIds.length >= 1 },
    { id: "five", emoji: "🔥", name: t("On a Roll", "Semakin Hebat", "势如破竹"), how: t("Finish 5 missions", "Selesaikan 5 misi", "完成 5 个任务"), earned: doneIds.length >= 5 },
    { id: "streak3", emoji: "📅", name: t("3-Day Streak", "Rentetan 3 Hari", "连续 3 天"), how: t("Finish a mission 3 days in a row", "Selesaikan misi 3 hari berturut-turut", "连续 3 天完成任务"), earned: (progress?.streak?.count ?? 0) >= 3 },
    { id: "perfect", emoji: "⭐", name: t("Perfectionist", "Sempurna", "完美主义者"), how: t("Get 3 stars on 3 missions", "Dapat 3 bintang dalam 3 misi", "3 个任务拿到 3 星"), earned: Object.values(progress?.done ?? {}).filter((d) => d.stars === 3).length >= 3 },
  ];
  for (const z of zones) {
    if (zone && z.id !== zone) continue;
    for (const stage of curriculum[z.id]) {
      const ids = stage.levels.flatMap((l) => l.missionIds);
      if (!ids.length) continue;
      list.push({
        id: `${z.id}-${stage.tier}`,
        emoji: z.emoji,
        name: { en: `${z.name.en} ${tierNames[stage.tier].en}`, ms: `${tierNames[stage.tier].ms} ${z.name.ms}`, zh: `${z.name.zh}${tierNames[stage.tier].zh}` },
        how: t(`Finish all ${ids.length} missions in this stage`, `Selesaikan kesemua ${ids.length} misi di peringkat ini`, `完成本阶段全部 ${ids.length} 个任务`),
        earned: ids.every((id) => progress?.done[id]),
      });
    }
  }
  return list;
}
