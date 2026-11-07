import type { Text } from "@/i18n/config";
import { T, fracText, isCorrect, makeRng, shuffle, type Level, type Question, type Rng } from "./core";
import type { CategoryId, Topic } from "./types";
import { arithmeticTopics } from "./topics/arithmetic";
import { numberTopics } from "./topics/numbers";
import { fractionTopics } from "./topics/fractions";
import { algebraTopics } from "./topics/algebra";
import { geometryTopics } from "./topics/geometry";
import { dataTopics } from "./topics/data";
import { universityTopics } from "./topics/university";

export type { Topic, CategoryId } from "./types";
export type { Level, Question } from "./core";
export { isCorrect, makeRng } from "./core";

// ─────────────── Levels (Malaysian school stages) ───────────────

export type LevelInfo = { id: Level; slug: string; name: Text; years: Text; short: Text; emoji: string };

export const levels: LevelInfo[] = [
  { id: 0, slug: "beginner", name: T("Beginner", "Permulaan", "入门"), years: T("Year 1–3", "Tahun 1–3", "一至三年级"), short: T("Y1–3", "T1–3", "小1–3"), emoji: "🌱" },
  { id: 1, slug: "elementary", name: T("Elementary", "Asas", "基础"), years: T("Year 4–6", "Tahun 4–6", "四至六年级"), short: T("Y4–6", "T4–6", "小4–6"), emoji: "📘" },
  { id: 2, slug: "intermediate", name: T("Intermediate", "Pertengahan", "中级"), years: T("Form 1–3", "Tingkatan 1–3", "中一至中三"), short: T("F1–3", "Tg1–3", "中1–3"), emoji: "🧩" },
  { id: 3, slug: "advanced", name: T("Advanced", "Lanjutan", "高级"), years: T("Form 4–5 & Pre-U", "Tingkatan 4–5 & Pra-U", "中四至中五及大学先修"), short: T("F4–5", "Tg4–5", "中4–5"), emoji: "🚀" },
  { id: 4, slug: "university", name: T("Advanced Learning", "Pembelajaran Lanjutan", "进阶学习"), years: T("University", "Universiti", "大学"), short: T("Uni", "Uni", "大学"), emoji: "🎓" },
];

export const levelBySlug = (slug: string) => levels.find((l) => l.slug === slug);

// ─────────────── Categories (the 15 strands + university) ───────────────

export type CategoryInfo = { id: CategoryId; no: string; name: Text; emoji: string };

export const categories: CategoryInfo[] = [
  { id: "number", no: "01", name: T("Number System", "Sistem Nombor", "数系"), emoji: "🔢" },
  { id: "arithmetic", no: "02", name: T("Basic Arithmetic", "Aritmetik Asas", "基础运算"), emoji: "➕" },
  { id: "fractions", no: "03", name: T("Fractions & Decimals", "Pecahan & Perpuluhan", "分数与小数"), emoji: "🍕" },
  { id: "percentage", no: "04", name: T("Percentage", "Peratus", "百分数"), emoji: "💸" },
  { id: "ratio", no: "05", name: T("Ratio & Proportion", "Nisbah & Kadaran", "比与比例"), emoji: "⚖️" },
  { id: "factors", no: "06", name: T("Factors & Multiples", "Faktor & Gandaan", "因数与倍数"), emoji: "🧱" },
  { id: "algebra", no: "07", name: T("Algebra", "Algebra", "代数"), emoji: "🔤" },
  { id: "powers", no: "08", name: T("Powers, Roots & Logs", "Kuasa, Punca & Log", "乘方、开方与对数"), emoji: "⚡" },
  { id: "geometry", no: "09", name: T("Geometry", "Geometri", "几何"), emoji: "📐" },
  { id: "mensuration", no: "10", name: T("Mensuration", "Pengukuran", "度量"), emoji: "📏" },
  { id: "coordinate", no: "11", name: T("Coordinate Geometry", "Geometri Koordinat", "坐标几何"), emoji: "📍" },
  { id: "trigonometry", no: "12", name: T("Trigonometry", "Trigonometri", "三角学"), emoji: "📡" },
  { id: "statistics", no: "13", name: T("Statistics", "Statistik", "统计"), emoji: "📊" },
  { id: "probability", no: "14", name: T("Probability", "Kebarangkalian", "概率"), emoji: "🎲" },
  { id: "discrete", no: "15", name: T("Logic & Discrete Maths", "Logik & Matematik Diskret", "逻辑与离散数学"), emoji: "🧠" },
  { id: "university", no: "U", name: T("University Maths", "Matematik Universiti", "大学数学"), emoji: "🎓" },
];

// ─────────────── All topics ───────────────

const categoryOrder = categories.map((c) => c.id);

export const topics: Topic[] = [...numberTopics, ...arithmeticTopics, ...fractionTopics, ...algebraTopics, ...geometryTopics, ...dataTopics, ...universityTopics]
  // keep a stable "zero to hero" order: by category, then by first level
  .sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category) || Math.min(...a.levels) - Math.min(...b.levels));

const byId = new Map(topics.map((t) => [t.id, t]));
export const getTopic = (id: string) => byId.get(id);

export const topicsInCategory = (id: CategoryId) => topics.filter((t) => t.category === id);

// The ordered path for one school stage. University gets only the
// Advanced Learning strand so it stays separate from school topics.
export function pathForLevel(level: Level): Topic[] {
  if (level === 4) {
    const uni = topics.filter((t) => t.category === "university");
    return [...uni, ...topics.filter((t) => t.levels.includes(4) && t.category !== "university")];
  }
  return topics.filter((t) => t.levels.includes(level) && t.category !== "university").sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category));
}

// If someone opens a topic at a level it doesn't have, use the closest one.
export function fitLevel(topic: Topic, level: Level): Level {
  if (topic.levels.includes(level)) return level;
  return topic.levels.reduce((best, l) => (Math.abs(l - level) < Math.abs(best - level) ? l : best), topic.levels[0]);
}

// Same topic + level + seed → same questions (used by the server to verify tests).
export function makeQuestions(topic: Topic, level: Level, seed: number, count: number): Question[] {
  const r = makeRng(seed);
  const used = new Set<string>();
  const out: Question[] = [];
  let tries = 0;
  while (out.length < count && tries < count * 8) {
    tries++;
    const q = topic.generate(fitLevel(topic, level), r);
    const key = q.prompt.en + q.answer;
    if (used.has(key) && tries < count * 6) continue;
    used.add(key);
    out.push(q);
  }
  return out;
}

export const TEST_SIZE = 10;
export const TEST_SECONDS = 300;
export const PASS_MARK = 8; // 8 / 10 = 80%
export const MATH_POINTS = 15; // league points for passing a topic test (first time per topic+level)

export const mathLevelKey = (topicId: string, level: Level) => `math:${topicId}:${level}`;

// ─────────────── Easy / Medium / Hard tiers ───────────────
// Medium = the student's class level. Easy = one level below (as multiple choice).
// Hard = one level above (typed, timed, no hints). If there is no level
// below/above, the same level is used and only the format changes.

export type Tier = "easy" | "medium" | "hard";
export const tiers: Tier[] = ["easy", "medium", "hard"];
export const HARD_SECONDS = 45;

export function tierLevel(topic: Topic, classLevel: Level, tier: Tier): Level {
  const sorted = [...topic.levels].sort((a, b) => a - b);
  const here = sorted.indexOf(fitLevel(topic, classLevel));
  if (tier === "easy") return sorted[Math.max(0, here - 1)];
  if (tier === "hard") return sorted[Math.min(sorted.length - 1, here + 1)];
  return sorted[here];
}

// Turn a typed question into a 4-option multiple-choice one (used for Easy).
export function toChoice(question: Question, r: Rng): Question {
  if (question.kind === "choice") return question;
  const fmt = (n: number) => String(Math.round(n * 100) / 100);
  const wrongs: string[] = [];

  if (question.kind === "set") {
    const values = question.answer.split(",").map((v) => Number(v.trim()));
    const variants = [values.map((v, i) => (i === 0 ? v + 1 : v)), values.map((v) => -v), values.map((v, i) => (i === values.length - 1 ? v - 1 : v)), values.map((v) => v * 2)];
    variants.forEach((v) => wrongs.push([...v].sort((a, b) => a - b).join(", ")));
  } else if (question.kind === "fraction" && question.answer.includes("/")) {
    const [n, d] = question.answer.split("/").map(Number);
    wrongs.push(fracText(d, n), fracText(n + 1, d), fracText(n, d + 1), fracText(-n, d));
  } else {
    const v = Number(question.answer);
    const step = Math.abs(v) >= 20 ? Math.max(1, Math.round(Math.abs(v) / 10)) : 1;
    [v + step, v - step, v * 2, -v, v + 10, v / 2].forEach((w) => wrongs.push(fmt(w)));
  }

  const correctValue = question.answer;
  const distinct = Array.from(new Set(wrongs)).filter((w) => w !== correctValue && w !== "-0" && !isCorrect(question, w));
  return { ...question, kind: "choice", choices: shuffle(r, [correctValue, ...distinct.slice(0, 3)]) };
}

export function tierQuestion(topic: Topic, classLevel: Level, tier: Tier, r: Rng): Question {
  const q = topic.generate(tierLevel(topic, classLevel, tier), r);
  return tier === "easy" ? toChoice(q, r) : q;
}

// Fixed worked examples for one tier (same seed → same examples on server and browser).
export function tierExamples(topic: Topic, classLevel: Level, tier: Tier, page = 0): Question[] {
  let seed = 7;
  for (const ch of `${topic.id}:${tier}:${classLevel}:${page}`) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  return makeQuestions(topic, tierLevel(topic, classLevel, tier), seed, 3);
}

// ─────────────── Master challenge ───────────────
export const MASTER_SIZE = 8;
export const MASTER_SECONDS = 240;
export const MASTER_PASS = 7;
export const MASTER_POINTS = 25;
export const masterKey = (topicId: string) => `math-master:${topicId}`;

// Mixed hard questions: mostly Hard tier, some Medium, all typed.
export function makeMasterQuestions(topic: Topic, classLevel: Level, seed: number): Question[] {
  const hard = makeQuestions(topic, tierLevel(topic, classLevel, "hard"), seed, MASTER_SIZE);
  const medium = makeQuestions(topic, tierLevel(topic, classLevel, "medium"), seed + 1, MASTER_SIZE);
  return hard.map((q, i) => (i % 3 === 2 ? medium[i] : q));
}
