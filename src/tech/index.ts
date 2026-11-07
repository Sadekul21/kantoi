import type { Text } from "@/i18n/config";
import { cyberMissions } from "./cyber";
import { dataMissions } from "./dataport";
import { codeMissions } from "./codecore";
import { extraCyber, extraData } from "./extra";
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
  welcome: Text; // what that character says when you walk in
  theme: "cyber" | "data" | "code";
};

// Code Core first: it is where most players start their CS journey.
export const districts: District[] = [
  {
    id: "cyber",
    emoji: "🛡️",
    name: t("Cyber Fort", "Kubu Siber", "网络安全堡垒"),
    tagline: t("Defend people and systems: phishing, passwords, firewalls, SOC and encryption.", "Lindungi manusia dan sistem: phishing, kata laluan, firewall, SOC dan penyulitan.", "保护人和系统：钓鱼、密码、防火墙、安全运营中心和加密。"),
    boss: { name: "Captain Aida", role: t("SOC Lead, Cyber Fort", "Ketua SOC, Kubu Siber", "网络安全堡垒 SOC 主管") },
    welcome: t("Agent, the alarms never sleep here. Every ticket is a real attack pattern — learn to stop it before it stops us.", "Ejen, penggera di sini tak pernah tidur. Setiap tiket ialah corak serangan sebenar — belajar menghentikannya sebelum ia menghentikan kita.", "特工，这里的警报从不停歇。每张工单都是真实的攻击模式——在它打倒我们之前学会阻止它。"),
    theme: "cyber",
  },
  {
    id: "data",
    emoji: "📊",
    name: t("Data Port", "Pelabuhan Data", "数据港"),
    tagline: t("Turn messy numbers into smart decisions: charts, cleaning, SQL, A/B tests and machine learning.", "Tukar nombor bersepah kepada keputusan bijak: carta, pembersihan, SQL, ujian A/B dan pembelajaran mesin.", "把杂乱的数字变成聪明的决策：图表、清洗、SQL、A/B 测试和机器学习。"),
    boss: { name: "Encik Ravi", role: t("Head of Analytics, Data Port", "Ketua Analitik, Pelabuhan Data", "数据港分析主管") },
    welcome: t("Welcome to the port! Numbers arrive here messy every day. Turn them into decisions people can trust.", "Selamat datang ke pelabuhan! Nombor tiba di sini bersepah setiap hari. Tukarkannya menjadi keputusan yang boleh dipercayai.", "欢迎来到数据港！每天到这里的数字都乱七八糟。把它们变成大家信得过的决策。"),
    theme: "data",
  },
  {
    id: "code",
    emoji: "💻",
    name: t("Code Core", "Teras Kod", "代码核心"),
    tagline: t("Think like a computer scientist: programming, logic, algorithms, data structures, the web, Git and APIs.", "Berfikir seperti saintis komputer: pengaturcaraan, logik, algoritma, struktur data, web, Git dan API.", "像计算机科学家一样思考：编程、逻辑、算法、数据结构、网络、Git 和 API。"),
    boss: { name: "Dr. Hana", role: t("Principal Engineer, Code Core", "Jurutera Utama, Teras Kod", "代码核心首席工程师") },
    welcome: t("Hi! Every app you love started as small steps like these. Write code, break it, fix it — that's how engineers grow.", "Hai! Setiap aplikasi yang anda suka bermula dengan langkah kecil seperti ini. Tulis kod, rosakkan, baiki — begitulah jurutera berkembang.", "你好！你喜欢的每个 App 都是从这样的小步骤开始的。写代码、弄坏它、修好它——工程师就是这样成长的。"),
    theme: "code",
  },
];

export const tiers: { id: Tier; slug: string; emoji: string; name: Text; who: Text }[] = [
  { id: 0, slug: "explorer", emoji: "🌱", name: t("Explorer", "Peneroka", "探索者"), who: t("School", "Sekolah", "中小学") },
  { id: 1, slug: "builder", emoji: "🔧", name: t("Builder", "Pembina", "建造者"), who: t("College", "Kolej", "学院") },
  { id: 2, slug: "pro", emoji: "🚀", name: t("Pro", "Pro", "专业"), who: t("University & work", "Universiti & kerjaya", "大学与职场") },
];

const order: DistrictId[] = ["code", "cyber", "data"];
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
