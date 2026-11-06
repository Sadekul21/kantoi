import type { Text } from "@/i18n/config";
import { aiLevels } from "./aiBohong";
import { scamLevels } from "./scamHunter";
import { faktaPosts } from "./faktaAuta";

// What the browser remembers about a player (see src/lib/progress.ts).
export type Progress = {
  points: number;
  completed: string[];
  streak: number;
  lastPlayed: string | null;
  bossWins: number;
  semakChecks: number;
  familyCreated: number;
};

export type Badge = {
  id: string;
  icon: "search" | "bot" | "phone" | "news" | "flame" | "crown" | "shield" | "heart";
  title: Text;
  description: Text;
  earned: (progress: Progress) => boolean;
};

function finishedAll(progress: Progress, prefix: string, ids: string[]) {
  return ids.every((id) => progress.completed.includes(`${prefix}:${id}`));
}

export const badges: Badge[] = [
  {
    id: "first-catch",
    icon: "search",
    title: { en: "First catch", ms: "Tangkapan pertama", zh: "第一次抓到" },
    description: { en: "Solve your first challenge", ms: "Selesaikan cabaran pertama", zh: "完成第一个挑战" },
    earned: (p) => p.completed.length >= 1,
  },
  {
    id: "ai-checker",
    icon: "bot",
    title: { en: "AI checker", ms: "Penyemak AI", zh: "AI 检查员" },
    description: { en: "Finish every AI Bohong! level", ms: "Tamatkan semua tahap AI Bohong!", zh: "完成所有 AI Bohong! 关卡" },
    earned: (p) => finishedAll(p, "ai", aiLevels.map((l) => l.id)),
  },
  {
    id: "scam-hunter",
    icon: "phone",
    title: { en: "Scam hunter", ms: "Pemburu scam", zh: "诈骗猎人" },
    description: { en: "Finish every Scam Hunter level", ms: "Tamatkan semua tahap Scam Hunter", zh: "完成所有 Scam Hunter 关卡" },
    earned: (p) => finishedAll(p, "scam", scamLevels.map((l) => l.id)),
  },
  {
    id: "fact-finder",
    icon: "news",
    title: { en: "Fact finder", ms: "Pencari fakta", zh: "真相搜寻者" },
    description: { en: "Finish every Fakta atau Auta? post", ms: "Tamatkan semua hantaran Fakta atau Auta?", zh: "完成所有 Fakta atau Auta? 帖子" },
    earned: (p) => finishedAll(p, "fakta", faktaPosts.map((l) => l.id)),
  },
  {
    id: "streak-3",
    icon: "flame",
    title: { en: "On fire", ms: "Semangat membara", zh: "火力全开" },
    description: { en: "Play 3 days in a row", ms: "Main 3 hari berturut-turut", zh: "连续玩 3 天" },
    earned: (p) => p.streak >= 3,
  },
  {
    id: "boss-beaten",
    icon: "crown",
    title: { en: "Boss beaten", ms: "Bos tumpas", zh: "打败 Boss" },
    description: { en: "Beat the AI scammer", ms: "Kalahkan scammer AI", zh: "打败 AI 骗子" },
    earned: (p) => p.bossWins >= 1,
  },
  {
    id: "semak-dulu",
    icon: "shield",
    title: { en: "Check first", ms: "Semak dulu", zh: "先核实" },
    description: { en: "Use Semak Dulu to check a message", ms: "Guna Semak Dulu untuk semak mesej", zh: "用 Semak Dulu 检查一条信息" },
    earned: (p) => p.semakChecks >= 1,
  },
  {
    id: "family-protector",
    icon: "heart",
    title: { en: "Family protector", ms: "Pelindung keluarga", zh: "家庭守护者" },
    description: { en: "Create a Family Shield challenge", ms: "Cipta cabaran Perisai Keluarga", zh: "创建家庭护盾挑战" },
    earned: (p) => p.familyCreated >= 1,
  },
];
