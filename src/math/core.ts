import type { Text } from "@/i18n/config";

// ─────────────────────────────────────────────────────────────
// Math Lab building blocks.
// Every question is made by code (not AI), so the answer is always right.
// A "seed" makes the same set of questions again — the server uses this
// to check test scores without trusting the browser.
// ─────────────────────────────────────────────────────────────

// 0 Beginner (Year 1–3) · 1 Elementary (Year 4–6) · 2 Intermediate (Form 1–3)
// 3 Advanced (Form 4–5 & Pre-U) · 4 University
export type Level = 0 | 1 | 2 | 3 | 4;
export const allLevels: Level[] = [0, 1, 2, 3, 4];

export type Question = {
  prompt: Text;
  kind: "number" | "fraction" | "choice" | "set";
  answer: string; // the correct answer, written as text
  choices?: string[];
  steps: string[]; // worked solution, shown after answering
};

export type Rng = () => number;

// Small fast random generator that gives the same numbers for the same seed.
export function makeRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const T = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });
export const S = (same: string): Text => ({ en: same, ms: same, zh: same });

export const int = (r: Rng, min: number, max: number) => min + Math.floor(r() * (max - min + 1));
export const pick = <V>(r: Rng, items: V[]): V => items[int(r, 0, items.length - 1)];

export function shuffle<V>(r: Rng, items: V[]): V[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = int(r, 0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}
export const lcm = (a: number, b: number) => Math.abs(a * b) / gcd(a, b);
export const round2 = (n: number) => Math.round(n * 100) / 100;

// "6/8" → "3/4", "8/4" → "2", "-2/6" → "-1/3"
export function fracText(n: number, d: number) {
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(n, d);
  n /= g;
  d /= g;
  return d === 1 ? String(n) : `${n}/${d}`;
}

export const ROUND2 = T(
  " (round to 2 decimal places)",
  " (bundarkan kepada 2 tempat perpuluhan)",
  "（四舍五入到小数点后两位）",
);

export function addText(base: Text, extra: Text): Text {
  return { en: base.en + extra.en, ms: base.ms + extra.ms, zh: base.zh + extra.zh };
}

// Question makers — keep generators short and readable.
export function numberQ(prompt: Text, answer: number, steps: string[]): Question {
  return { prompt, kind: "number", answer: String(round2(answer)), steps };
}

export function fractionQ(prompt: Text, n: number, d: number, steps: string[]): Question {
  return { prompt, kind: "fraction", answer: fracText(n, d), steps };
}

export function setQ(prompt: Text, values: number[], steps: string[]): Question {
  return { prompt, kind: "set", answer: [...values].sort((a, b) => a - b).join(", "), steps };
}

export function choiceQ(r: Rng, prompt: Text, correct: string, wrongs: string[], steps: string[]): Question {
  const unique = Array.from(new Set(wrongs.filter((w) => w !== correct))).slice(0, 3);
  return { prompt, kind: "choice", answer: correct, choices: shuffle(r, [correct, ...unique]), steps };
}

// ─────────────── Checking answers ───────────────

function parseValue(text: string): number | null {
  const clean = text.trim().replace(/,/g, "").replace(/\s+/g, "").replace(/−/g, "-");
  if (!clean) return null;
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(clean)) {
    const [n, d] = clean.split("/").map(Number);
    return d === 0 ? null : n / d;
  }
  // Mixed number like "1 1/2" typed as "1_1/2" is rare; accept plain numbers.
  const value = Number(clean);
  return Number.isFinite(value) ? value : null;
}

export function isCorrect(question: Question, input: string): boolean {
  if (question.kind === "choice") return input === question.answer;

  if (question.kind === "set") {
    const wanted = question.answer.split(",").map((v) => Number(v.trim()));
    const given = input
      .split(/[,;\s]+/)
      .filter(Boolean)
      .map((v) => parseValue(v));
    if (given.some((v) => v === null) || given.length !== wanted.length) return false;
    const sorted = (given as number[]).sort((a, b) => a - b);
    return sorted.every((v, i) => Math.abs(v - wanted[i]) < 0.011);
  }

  const wanted = parseValue(question.answer);
  const given = parseValue(input);
  if (wanted === null || given === null) return false;
  // Allow tiny rounding differences (e.g. 0.33 for 1/3).
  return Math.abs(wanted - given) < 0.011 + Math.abs(wanted) * 1e-6;
}
