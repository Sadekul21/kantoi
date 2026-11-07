"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Progress } from "@/data/badges";
import { todayKey } from "@/data/quick";

// The player's progress is saved in the browser (localStorage), so anyone can
// play without signing in. Signed-in players ALSO get points saved on the
// server for the Campus League (see syncResult below).

const STORAGE_KEY = "kantoi-progress";
const CHANGE_EVENT = "kantoi-progress-change";

const emptyProgress: Progress = {
  points: 0,
  completed: [],
  streak: 0,
  lastPlayed: null,
  bossWins: 0,
  semakChecks: 0,
  familyCreated: 0,
};

export function loadProgress(): Progress {
  if (typeof window === "undefined") return emptyProgress;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? { ...emptyProgress, ...JSON.parse(saved) } : emptyProgress;
  } catch {
    return emptyProgress;
  }
}

function saveProgress(progress: Progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Private browsing can block storage. The game still works, it just won't remember.
  }
}

// Let components re-render when progress changes in another part of the page.
export function onProgressChange(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function updateStreak(progress: Progress): Progress {
  const today = todayKey();
  if (progress.lastPlayed === today) return progress;

  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toLocaleDateString("en-CA", {
    timeZone: "Asia/Kuala_Lumpur",
  });
  const streak = progress.lastPlayed === yesterday ? progress.streak + 1 : 1;
  return { ...progress, streak, lastPlayed: today };
}

// Call this after every answer. Points are only added the first time a level is solved.
export function recordResult(levelKey: string, correct: boolean, points: number) {
  let progress = updateStreak(loadProgress());
  const isNew = correct && !progress.completed.includes(levelKey);

  if (isNew) {
    progress = {
      ...progress,
      points: progress.points + points,
      completed: [...progress.completed, levelKey],
    };
  }

  saveProgress(progress);
  return { progress, isNew };
}

export function addCount(field: "bossWins" | "semakChecks" | "familyCreated") {
  const progress = loadProgress();
  saveProgress({ ...progress, [field]: progress[field] + 1 });
}

// Send the answer to the server. The server checks it again and, if the
// player is signed in, saves the points for their campus.
export async function syncResult(levelKey: string, answer: string) {
  try {
    const response = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ levelKey, answer }),
    });
    if (!response.ok) return null;
    return (await response.json()) as { signedIn: boolean; saved: boolean; already: boolean };
  } catch {
    return null;
  }
}

// React hook: the current progress, kept up to date. Returns null while the page
// is still loading on the server (localStorage only exists in the browser).
function readRaw() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function useProgress(): Progress | null {
  const raw = useSyncExternalStore(onProgressChange, readRaw, () => null);
  return useMemo(() => {
    if (raw === null) return null;
    try {
      return raw ? { ...emptyProgress, ...JSON.parse(raw) } : emptyProgress;
    } catch {
      return emptyProgress;
    }
  }, [raw]);
}

// React hook: today's date key ("2026-11-07"), or null during server rendering.
const noSubscribe = () => () => {};
export function useToday(): string | null {
  return useSyncExternalStore(noSubscribe, todayKey, () => null);
}

// After signing in, add game levels finished on another device (or as a guest).
export function mergeCompleted(levelKeys: string[], pointsFor: (levelKey: string) => number) {
  const progress = loadProgress();
  const fresh = levelKeys.filter((key) => !progress.completed.includes(key));
  if (fresh.length === 0) return;
  saveProgress({
    ...progress,
    completed: [...progress.completed, ...fresh],
    points: progress.points + fresh.reduce((sum, key) => sum + pointsFor(key), 0),
  });
}
