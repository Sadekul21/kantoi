// Shared (browser + server) shapes for Math Lab progress, and how to merge two copies.
// Used when a guest signs in: their browser progress is merged into their account.

export type TestRecord = { best: number; passed: boolean; attempts: number };
export type PracticeRecord = { right: number; wrong: number; streak: number };
export type Activity = { t: number; kind: "practice" | "test" | "master"; topicId: string; level: number; score?: number; total?: number; ok?: boolean };

export type MathProgress = {
  tests: Record<string, TestRecord>;
  practice: Record<string, PracticeRecord>;
  master: Record<string, TestRecord>; // key = topic id
  activity: Activity[]; // newest first, max 40
};

export const emptyMath: MathProgress = { tests: {}, practice: {}, master: {}, activity: [] };
export const MAX_ACTIVITY = 40;

function mergeTests(a: Record<string, TestRecord>, b: Record<string, TestRecord>) {
  const out: Record<string, TestRecord> = { ...a };
  for (const [key, rec] of Object.entries(b)) {
    const old = out[key];
    out[key] = old ? { best: Math.max(old.best, rec.best), passed: old.passed || rec.passed, attempts: Math.max(old.attempts, rec.attempts) } : rec;
  }
  return out;
}

function mergePractice(a: Record<string, PracticeRecord>, b: Record<string, PracticeRecord>) {
  const out: Record<string, PracticeRecord> = { ...a };
  for (const [key, rec] of Object.entries(b)) {
    const old = out[key];
    // Take the copy with more answers (adding would double-count after repeated syncs).
    out[key] = !old || rec.right + rec.wrong > old.right + old.wrong ? rec : old;
  }
  return out;
}

export function mergeMath(a: MathProgress, b: MathProgress): MathProgress {
  const seen = new Set<string>();
  const activity = [...a.activity, ...b.activity]
    .sort((x, y) => y.t - x.t)
    .filter((item) => {
      const key = `${item.t}:${item.kind}:${item.topicId}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, MAX_ACTIVITY);
  return {
    tests: mergeTests(a.tests, b.tests),
    practice: mergePractice(a.practice, b.practice),
    master: mergeTests(a.master, b.master),
    activity,
  };
}

export function normalizeMath(value: Partial<MathProgress> | null | undefined): MathProgress {
  return {
    tests: value?.tests ?? {},
    practice: value?.practice ?? {},
    master: value?.master ?? {},
    activity: Array.isArray(value?.activity) ? value.activity : [],
  };
}
