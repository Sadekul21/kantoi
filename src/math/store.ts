"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Level } from "./core";
import { emptyMath, MAX_ACTIVITY, normalizeMath, type Activity, type MathProgress, type PracticeRecord, type TestRecord } from "./merge";

export type { MathProgress, PracticeRecord, TestRecord, Activity } from "./merge";

// Math Lab progress, saved in the browser so it works without signing in.
// Keys look like "fractions:2" (topic id + level). Signed-in players also get
// a copy in their account (see lib/accountSync.ts).

const KEY = "kantoi-math";
const EVENT = "kantoi-math-change";

export const recordKey = (topicId: string, level: Level) => `${topicId}:${level}`;

export function loadMath(): MathProgress {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? normalizeMath(JSON.parse(raw)) : emptyMath;
  } catch {
    return emptyMath;
  }
}

export function saveMath(progress: MathProgress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Storage can be blocked in private mode — the lab still works for this visit.
  }
}

function addActivity(list: Activity[], item: Activity) {
  // Many practice answers in a row on the same topic count as one activity line.
  const [last, ...rest] = list;
  if (last && item.kind === "practice" && last.kind === "practice" && last.topicId === item.topicId && last.level === item.level) {
    return [{ ...item, score: (last.score ?? 0) + (item.ok ? 1 : 0), total: (last.total ?? 0) + 1 }, ...rest];
  }
  const fresh = item.kind === "practice" ? { ...item, score: item.ok ? 1 : 0, total: 1 } : item;
  return [fresh, ...list].slice(0, MAX_ACTIVITY);
}

export function savePractice(topicId: string, level: Level, correct: boolean) {
  const progress = loadMath();
  const key = recordKey(topicId, level);
  const old = progress.practice[key] ?? { right: 0, wrong: 0, streak: 0 };
  const next = correct ? { right: old.right + 1, wrong: old.wrong, streak: old.streak + 1 } : { right: old.right, wrong: old.wrong + 1, streak: 0 };
  saveMath({
    ...progress,
    practice: { ...progress.practice, [key]: next },
    activity: addActivity(progress.activity, { t: Date.now(), kind: "practice", topicId, level, ok: correct }),
  });
  return next;
}

function bump(old: TestRecord | undefined, score: number, passed: boolean): TestRecord {
  const base = old ?? { best: 0, passed: false, attempts: 0 };
  return { best: Math.max(base.best, score), passed: base.passed || passed, attempts: base.attempts + 1 };
}

export function saveTest(topicId: string, level: Level, score: number, total: number, passed: boolean) {
  const progress = loadMath();
  const key = recordKey(topicId, level);
  saveMath({
    ...progress,
    tests: { ...progress.tests, [key]: bump(progress.tests[key], score, passed) },
    activity: addActivity(progress.activity, { t: Date.now(), kind: "test", topicId, level, score, total, ok: passed }),
  });
}

export function saveMaster(topicId: string, level: Level, score: number, total: number, passed: boolean) {
  const progress = loadMath();
  saveMath({
    ...progress,
    master: { ...progress.master, [topicId]: bump(progress.master[topicId], score, passed) },
    activity: addActivity(progress.activity, { t: Date.now(), kind: "master", topicId, level, score, total, ok: passed }),
  });
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readRaw() {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

// Returns null during server rendering (no localStorage there).
export function useMathProgress(): MathProgress | null {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return useMemo(() => {
    if (raw === null) return null;
    try {
      return raw ? normalizeMath(JSON.parse(raw)) : emptyMath;
    } catch {
      return emptyMath;
    }
  }, [raw]);
}

// ─────────────── Scores and status ───────────────

export function accuracy(record?: PracticeRecord) {
  if (!record || record.right + record.wrong === 0) return null;
  return Math.round((record.right / (record.right + record.wrong)) * 100);
}

export function masteryScore(practice?: PracticeRecord, test?: TestRecord) {
  const acc = accuracy(practice);
  const testPercent = test ? test.best * 10 : null;
  if (acc === null && testPercent === null) return null;
  if (testPercent === null) return Math.round((acc ?? 0) * 0.6);
  if (acc === null) return testPercent;
  return Math.round(acc * 0.4 + testPercent * 0.6);
}

export type TopicStatus = "mastered" | "proficient" | "familiar" | "attempted" | "none";
export const statusOrder: TopicStatus[] = ["mastered", "proficient", "familiar", "attempted", "none"];
export const statusWeight: Record<TopicStatus, number> = { mastered: 100, proficient: 75, familiar: 50, attempted: 20, none: 0 };

// Mastered   = passed the Master challenge
// Proficient = passed a Test (8/10)
// Familiar   = 5+ correct practice answers with 60%+ accuracy, or a test score of 5+
// Attempted  = tried anything
export function topicStatus(progress: MathProgress | null, topicId: string): TopicStatus {
  if (!progress) return "none";
  if (progress.master[topicId]?.passed) return "mastered";
  const prefix = `${topicId}:`;
  const tests = Object.entries(progress.tests).filter(([k]) => k.startsWith(prefix)).map(([, v]) => v);
  const practice = Object.entries(progress.practice).filter(([k]) => k.startsWith(prefix)).map(([, v]) => v);
  if (tests.some((t) => t.passed)) return "proficient";
  const right = practice.reduce((n, p) => n + p.right, 0);
  const total = practice.reduce((n, p) => n + p.right + p.wrong, 0);
  if ((right >= 5 && right / total >= 0.6) || tests.some((t) => t.best >= 5)) return "familiar";
  if (total > 0 || tests.length > 0 || progress.master[topicId]) return "attempted";
  return "none";
}
