"use client";

import { useSyncExternalStore } from "react";

// Tiny WebAudio sound effects, no audio files. Muted state is remembered per device.
const KEY = "kantoi-sound";
let ctx: AudioContext | null = null;

export function soundOn() {
  try {
    return window.localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}
export function setSound(on: boolean) {
  try {
    window.localStorage.setItem(KEY, on ? "on" : "off");
    window.dispatchEvent(new Event("kantoi-sound-change"));
  } catch {
    // ignore
  }
}

// React hook: current mute state, updated everywhere when it changes.
export function useSound() {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("kantoi-sound-change", cb);
      return () => window.removeEventListener("kantoi-sound-change", cb);
    },
    soundOn,
    () => true,
  );
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = "square", vol = 0.05) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, ctx.currentTime + start);
  g.gain.setValueAtTime(vol, ctx.currentTime + start);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur);
  o.connect(g).connect(ctx.destination);
  o.start(ctx.currentTime + start);
  o.stop(ctx.currentTime + start + dur + 0.02);
}

const SOUNDS: Record<string, () => void> = {
  block: () => tone(880, 0, 0.08, "square", 0.04),
  breach: () => {
    tone(160, 0, 0.25, "sawtooth", 0.06);
    tone(120, 0.12, 0.3, "sawtooth", 0.05);
  },
  served: () => tone(660, 0, 0.05, "sine", 0.03),
  error: () => tone(200, 0, 0.18, "triangle", 0.06),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.1, 0.18, "triangle", 0.06)),
  coin: () => {
    tone(988, 0, 0.06, "square", 0.04);
    tone(1319, 0.06, 0.12, "square", 0.04);
  },
};

export function play(name: keyof typeof SOUNDS) {
  if (typeof window === "undefined" || !soundOn()) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    SOUNDS[name]();
  } catch {
    // audio not available
  }
}

export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
