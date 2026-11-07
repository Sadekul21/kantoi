import type { Text } from "@/i18n/config";
import { cyberMissions } from "./cyber";
import { dataMissions } from "./dataport";
import type { DistrictId, Mission, Tier } from "./types";

export * from "./types";
export { checkBoss, BOSS_SECONDS, passMark, tierPoints, tierXp } from "./check";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export type District = {
  id: DistrictId;
  emoji: string;
  name: Text;
  tagline: Text;
  boss: { name: string; role: Text }; // the character who gives you tickets
  theme: "cyber" | "data";
};

export const districts: District[] = [
  {
    id: "cyber",
    emoji: "🛡️",
    name: t("Cyber Fort", "Kubu Siber", "网络安全堡垒"),
    tagline: t("Defend people and systems: phishing, passwords, firewalls, SOC and encryption.", "Lindungi manusia dan sistem: phishing, kata laluan, firewall, SOC dan penyulitan.", "保护人和系统：钓鱼、密码、防火墙、安全运营中心和加密。"),
    boss: { name: "Captain Aida", role: t("SOC Lead, Cyber Fort", "Ketua SOC, Kubu Siber", "网络安全堡垒 SOC 主管") },
    theme: "cyber",
  },
  {
    id: "data",
    emoji: "📊",
    name: t("Data Port", "Pelabuhan Data", "数据港"),
    tagline: t("Turn messy numbers into smart decisions: charts, cleaning, SQL, A/B tests and machine learning.", "Tukar nombor bersepah kepada keputusan bijak: carta, pembersihan, SQL, ujian A/B dan pembelajaran mesin.", "把杂乱的数字变成聪明的决策：图表、清洗、SQL、A/B 测试和机器学习。"),
    boss: { name: "Encik Ravi", role: t("Head of Analytics, Data Port", "Ketua Analitik, Pelabuhan Data", "数据港分析主管") },
    theme: "data",
  },
];

export const tiers: { id: Tier; slug: string; emoji: string; name: Text; who: Text }[] = [
  { id: 0, slug: "explorer", emoji: "🌱", name: t("Explorer", "Peneroka", "探索者"), who: t("School", "Sekolah", "中小学") },
  { id: 1, slug: "builder", emoji: "🔧", name: t("Builder", "Pembina", "建造者"), who: t("College", "Kolej", "学院") },
  { id: 2, slug: "pro", emoji: "🚀", name: t("Pro", "Pro", "专业"), who: t("University & work", "Universiti & kerjaya", "大学与职场") },
];

export const missions: Mission[] = [...cyberMissions, ...dataMissions];
const byId = new Map(missions.map((m) => [m.id, m]));
export const getMission = (id: string) => byId.get(id);
export const getDistrict = (id: string) => districts.find((d) => d.id === id);
export const missionsFor = (district: DistrictId, tier: Tier) => missions.filter((m) => m.district === district && m.tier === tier);

// Agent ranks by total XP.
export const ranks = [
  { xp: 0, name: t("Recruit", "Rekrut", "新兵") },
  { xp: 200, name: t("Analyst", "Penganalisis", "分析员") },
  { xp: 600, name: t("Specialist", "Pakar", "专员") },
  { xp: 1100, name: t("Lead Agent", "Ejen Utama", "首席特工") },
  { xp: 1800, name: t("Chief of Tech City", "Ketua Bandar Teknologi", "科技城总长") },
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
