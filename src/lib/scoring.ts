import { aiLevels } from "@/data/aiBohong";
import { scamLevels, type ScamAction } from "@/data/scamHunter";
import { faktaPosts } from "@/data/faktaAuta";
import { getDailyQuestion, todayKey } from "@/data/quick";

// Points for each kind of challenge.
export const POINTS = {
  ai: 10,
  scam: 15,
  fakta: 10,
  daily: 20,
  boss: 30,
};

// Every challenge has a key like "ai:fractions", "scam:job", "fakta:rm1000" or "daily:2026-11-07".
// This function checks an answer against our own data, so the server never
// has to trust a score sent from the browser.
export function checkAnswer(levelKey: string, answer: string): { correct: boolean; points: number } | null {
  const [kind, id] = levelKey.split(":");

  if (kind === "ai") {
    const level = aiLevels.find((item) => item.id === id);
    if (!level) return null;
    return { correct: Number(answer) === level.wrongStep, points: POINTS.ai };
  }

  if (kind === "scam") {
    const level = scamLevels.find((item) => item.id === id);
    if (!level) return null;
    return { correct: level.correctActions.includes(answer as ScamAction), points: POINTS.scam };
  }

  if (kind === "fakta") {
    const post = faktaPosts.find((item) => item.id === id);
    if (!post) return null;
    return { correct: (answer === "fakta") === post.isTrue, points: POINTS.fakta };
  }

  if (kind === "daily") {
    // Only today's case counts.
    if (id !== todayKey()) return null;
    const question = getDailyQuestion(id);
    return { correct: (answer === "scam") === question.isScam, points: POINTS.daily };
  }

  return null;
}

// Rank names come from the dictionary; these are the point thresholds.
export const rankThresholds = [0, 50, 150, 300, 500];

export function rankIndex(points: number) {
  let index = 0;
  rankThresholds.forEach((limit, i) => {
    if (points >= limit) index = i;
  });
  return index;
}
