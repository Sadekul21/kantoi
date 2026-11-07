"use client";

import { useMemo, useSyncExternalStore } from "react";
import { recordResult } from "@/lib/progress";
import { getMission, tierPoints, tierXp } from "./index";

// Tech City progress in the browser (guests can play everything).
// Finishing a mission also marks "tech:<id>" in the shared game progress,
// so it syncs to the account and shows on the dashboard.

export type Agent = { name: string; suit: number; gear: number };
export type TechProgress = { done: Record<string, { stars: number; at: number }>; xp: number; agent?: Agent };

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

// Returns the XP earned this time (0 when replaying a mission you already finished).
export function saveMission(id: string, stars: number): number {
  const mission = getMission(id);
  if (!mission) return 0;
  const progress = load();
  const old = progress.done[id];
  const firstTime = !old;
  const gained = firstTime ? tierXp[mission.tier] : 0;
  const next: TechProgress = {
    ...progress,
    xp: progress.xp + gained,
    done: { ...progress.done, [id]: { stars: Math.max(stars, old?.stars ?? 0), at: Date.now() } },
  };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // private mode: progress lasts for this visit only
  }
  if (firstTime) recordResult(`tech:${id}`, true, tierPoints[mission.tier]);
  return gained;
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
