"use client";

import { loadMath, saveMath } from "@/math/store";
import type { MathProgress } from "@/math/merge";
import { loadProgress, mergeCompleted } from "./progress";
import { POINTS } from "./scoring";

// Keeps a signed-in player's browser progress and account progress in step.
// Guests never call the server: everything stays in localStorage.

let signedIn = false;
export const setSignedIn = (value: boolean) => {
  signedIn = value;
};

const pointsFor = (key: string) => POINTS[key.split(":")[0] as keyof typeof POINTS] ?? 0;

export async function syncAccount(): Promise<boolean> {
  if (!signedIn) return false;
  try {
    const completed = loadProgress().completed.filter((key) => /^[a-z]+:[a-z0-9-]{1,40}$/.test(key));
    const response = await fetch("/api/me/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ math: loadMath(), completed }),
    });
    if (!response.ok) return false;
    const merged = (await response.json()) as { math: MathProgress; completed: string[] };
    saveMath(merged.math);
    mergeCompleted(merged.completed, pointsFor);
    return true;
  } catch {
    return false;
  }
}
