"use client";

import { useMemo, useSyncExternalStore } from "react";
import { recordResult } from "@/lib/progress";
import { getMission, tierPoints, tierXp } from "./index";

// Tech City progress in the browser (guests can play everything).
// Finishing a mission also marks "tech:<id>" in the shared game progress,
// so it syncs to the account and shows on the dashboard.

export type Agent = { name: string; suit: number; gear: number };
// log: real play history (wins and attempts) used by the profile; tries: attempts per mission.
export type LogEntry = { id: string; at: number; ok: boolean; stars: number; xp: number };
export type TechProgress = {
  done: Record<string, { stars: number; at: number }>;
  xp: number;
  agent?: Agent;
  streak?: { day: string; count: number };
  coins?: number;
  best?: number;
  tries?: Record<string, number>;
  log?: LogEntry[];
};
const LOG_MAX = 300;

const KEY = "kantoi-tech";
const EVENT = "kantoi-tech-change";
const empty: TechProgress = { done: {}, xp: 0 };

function load(): TechProgress {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

export const dayKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

// Daily streak: finishing any mission today keeps it alive; missing a day resets it.
function bumpStreak(streak: TechProgress["streak"]) {
  const today = dayKey();
  if (streak?.day === today) return streak;
  const yesterday = dayKey(new Date(Date.now() - 864e5));
  return { day: today, count: streak?.day === yesterday ? streak.count + 1 : 1 };
}

// Returns the XP earned this time (0 when replaying a mission you already finished).
// Game missions (missions/) pass their own XP and points; classic missions use their tier.
export function saveMission(id: string, stars: number, reward?: { xp: number; points: number }): number {
  const mission = getMission(id);
  if (!mission && !reward) return 0;
  const progress = load();
  const old = progress.done[id];
  const firstTime = !old;
  const gained = firstTime ? (reward?.xp ?? tierXp[mission!.tier]) : 0;
  const streak = bumpStreak(progress.streak);
  const coins = Math.max(0, stars - (old?.stars ?? 0)) * 10; // coins for every new star earned
  const next: TechProgress = {
    ...progress,
    streak,
    best: Math.max(progress.best ?? 0, streak.count),
    coins: (progress.coins ?? 0) + coins,
    log: [...(progress.log ?? []), { id, at: Date.now(), ok: true, stars, xp: gained }].slice(-LOG_MAX),
    xp: progress.xp + gained,
    done: { ...progress.done, [id]: { stars: Math.max(stars, old?.stars ?? 0), at: Date.now() } },
  };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // private mode: progress lasts for this visit only
  }
  if (firstTime) recordResult(`tech:${id}`, true, reward?.points ?? tierPoints[mission!.tier]);
  return gained;
}

// Best stars saved so far for a mission (read straight from storage).
export const savedStars = (id: string) => load().done[id]?.stars ?? 0;

// Counts one attempt at a mission (a run that started). Failed attempts are logged too.
export function noteAttempt(id: string, ok = false) {
  try {
    const progress = load();
    const next: TechProgress = {
      ...progress,
      tries: { ...progress.tries, [id]: (progress.tries?.[id] ?? 0) + 1 },
      log: ok ? progress.log : [...(progress.log ?? []), { id, at: Date.now(), ok: false, stars: 0, xp: 0 }].slice(-LOG_MAX),
    };
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // ignore
  }
}

export function saveAgent(agent: Agent) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...load(), agent }));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // ignore
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

const readRaw = () => {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};

export function useTechProgress(): TechProgress | null {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return useMemo(() => {
    if (raw === null) return null;
    try {
      return raw ? { ...empty, ...JSON.parse(raw) } : empty;
    } catch {
      return empty;
    }
  }, [raw]);
}
