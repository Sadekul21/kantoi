import { getDb, hasMongo } from "./mongodb";
import type { MathProgress } from "@/math/merge";

// The app's own MongoDB collections (Better Auth keeps its own "user" and "session").

export type PlayerDoc = {
  _id: string; // the Better Auth user id
  name: string;
  campus: string | null;
  points: number;
};

export type ScoreDoc = {
  userId: string;
  levelKey: string;
  points: number;
  campus: string | null;
  createdAt: Date;
};

export type FamilyResult = { name: string; score: number; total: number; at: Date };

export type FamilyDoc = {
  _id: string; // short code used in the share link
  ownerId: string;
  ownerName: string;
  questionIds: string[];
  results: FamilyResult[];
  createdAt: Date;
};

// A signed-in player's saved learning progress (merged from their browsers).
export type ProgressDoc = {
  _id: string; // the Better Auth user id
  math: MathProgress;
  completed: string[]; // finished game levels, e.g. "scam:job"
  updatedAt: Date;
};

let indexesReady: Promise<unknown> | null = null;

export async function getCollections() {
    if (!hasMongo) throw new Error("MONGODB_URI is not set");
  const db = getDb();
  const players = db.collection<PlayerDoc>("players");
  const scores = db.collection<ScoreDoc>("scores");
  const families = db.collection<FamilyDoc>("families");
  const progress = db.collection<ProgressDoc>("progress");

  // Create indexes once per server start.
  // The unique index stops the same level being counted twice for one player.
  if (!indexesReady) {
    indexesReady = Promise.all([
      scores.createIndex({ userId: 1, levelKey: 1 }, { unique: true }),
      scores.createIndex({ createdAt: -1 }),
      families.createIndex({ ownerId: 1, createdAt: -1 }),
    ]).catch((error) => {
      indexesReady = null;
      throw error;
    });
  }
  await indexesReady;

  return { players, scores, families, progress };
}

// Monday 00:00 Malaysia time (UTC+8) of the current week.
export function startOfWeek() {
  const now = new Date();
  const myt = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  const day = (myt.getUTCDay() + 6) % 7; // Monday = 0
  const monday = Date.UTC(myt.getUTCFullYear(), myt.getUTCMonth(), myt.getUTCDate() - day);
  return new Date(monday - 8 * 60 * 60 * 1000);
}
