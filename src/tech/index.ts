import type { Text } from "@/i18n/config";
import { cyberMissions } from "./cyber";
import { dataMissions } from "./dataport";
import { codeMissions } from "./codecore";
import { extraCyber, extraData } from "./extra";
import type { DistrictId, Mission, Tier } from "./types";
import { zones } from "./zones";

export * from "./types";
export { checkBoss, BOSS_SECONDS, passMark, tierPoints, tierXp } from "./check";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export type District = {
  id: DistrictId;
  emoji: string;
  name: Text;
  tagline: Text;
  boss: { name: string; role: Text }; // the character who gives you tickets
  welcome: Text; // what that character says when you walk in
  theme: DistrictId;
};

// Districts = the five zones (see zones.ts for colours, guide and story).
export const districts: District[] = zones.map((z) => ({ id: z.id, emoji: z.emoji, name: z.name, tagline: z.tagline, boss: { name: z.guide.name, role: z.guide.role }, welcome: z.welcome, theme: z.id }));

export const tiers: { id: Tier; slug: string; emoji: string; name: Text; who: Text }[] = [
  { id: 0, slug: "explorer", emoji: "🌱", name: t("Explorer", "Peneroka", "探索者"), who: t("School", "Sekolah", "中小学") },
  { id: 1, slug: "builder", emoji: "🔧", name: t("Builder", "Pembina", "建造者"), who: t("College", "Kolej", "学院") },
  { id: 2, slug: "pro", emoji: "🚀", name: t("Pro", "Pro", "专业"), who: t("University & work", "Universiti & kerjaya", "大学与职场") },
];

const order: DistrictId[] = ["code", "cyber", "data", "ai", "harbor"];
export const missions: Mission[] = [...codeMissions, ...cyberMissions, ...extraCyber, ...dataMissions, ...extraData].sort(
  (a, b) => order.indexOf(a.district) - order.indexOf(b.district) || a.tier - b.tier || a.ticket.localeCompare(b.ticket),
);
const byId = new Map(missions.map((m) => [m.id, m]));
export const getMission = (id: string) => byId.get(id);
export const getDistrict = (id: string) => districts.find((d) => d.id === id);
export const missionsFor = (district: DistrictId, tier: Tier) => missions.filter((m) => m.district === district && m.tier === tier);

// Agent ranks by total XP.
export const ranks = [
  { xp: 0, name: t("Recruit", "Rekrut", "新兵") },
  { xp: 300, name: t("Analyst", "Penganalisis", "分析员") },
  { xp: 900, name: t("Specialist", "Pakar", "专员") },
  { xp: 1800, name: t("Lead Agent", "Ejen Utama", "首席特工") },
  { xp: 3000, name: t("Chief of Tech City", "Ketua Bandar Teknologi", "科技城总长") },
];

export const rankFor = (xp: number) => {
  let index = 0;
  ranks.forEach((rank, i) => {
    if (xp >= rank.xp) index = i;
  });
  return { index, rank: ranks[index], next: ranks[index + 1] ?? null };
};

// One badge for finishing every mission of a district tier.
export const badgeName = (district: District, tier: Tier) => ({
  en: `${district.name.en} ${tiers[tier].name.en}`,
  ms: `${tiers[tier].name.ms} ${district.name.ms}`,
  zh: `${district.name.zh}·${tiers[tier].name.zh}`,
});
