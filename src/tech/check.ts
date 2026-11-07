import type { BossTask } from "./types";

// Shared answer checking (used in the browser and again on the server for boss scores).
export function checkBoss(task: BossTask, answer: string): boolean {
  if (task.kind === "choice") return answer === String(task.answer);
  const given = answer.trim().toLowerCase().replace(/,/g, "").replace(/\s+/g, " ");
  const correct = task.answer.trim().toLowerCase();
  const a = Number(given);
  const b = Number(correct);
  if (!Number.isNaN(a) && !Number.isNaN(b) && given !== "") return Math.abs(a - b) <= (task.tolerance ?? 0.01);
  return given === correct;
}

export const BOSS_SECONDS = 90;
export const passMark = (count: number) => (count <= 2 ? count : count - 1); // allow one mistake in 3+ questions
export const tierPoints = [15, 20, 25] as const; // League points per mission
export const tierXp = [50, 100, 150] as const;
