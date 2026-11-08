"use client";

import { useEffect, useState } from "react";
import { Coins } from "lucide-react";
import { play, reducedMotion } from "@/tech/sfx";

const COLOURS = ["#FFD23F", "#FF6B35", "#22D3EE", "#4ADE80", "#A78BFA", "#F472B6"];

// Win celebration: confetti burst, "+XP" and coins flying up, and a victory jingle.
export default function Celebration({ xp, coins, accent = "#FF6B35" }: { xp: number; coins: number; accent?: string }) {
  const [still] = useState(reducedMotion);
  useEffect(() => {
    play("win");
    const id = window.setTimeout(() => coins > 0 && play("coin"), 550);
    return () => window.clearTimeout(id);
  }, [coins]);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <style>{`@keyframes kfall{0%{transform:translate(0,-20px) rotate(0)}100%{transform:translate(var(--dx),420px) rotate(720deg);opacity:0}}@keyframes kup{0%{transform:translateY(20px) scale(.6);opacity:0}25%{opacity:1;transform:translateY(0) scale(1.15)}100%{transform:translateY(-90px) scale(1);opacity:0}}`}</style>
      {!still &&
        Array.from({ length: 36 }, (_, i) => (
          <span
            key={i}
            className="absolute top-0 block h-2.5 w-1.5 rounded-sm"
            style={{ left: `${(i * 37) % 100}%`, background: COLOURS[i % COLOURS.length], animation: `kfall ${1.4 + (i % 5) * 0.25}s ease-in ${(i % 7) * 0.06}s forwards`, ["--dx" as string]: `${((i * 53) % 120) - 60}px` }}
          />
        ))}
      {!still && (
        <div className="absolute left-1/2 top-1/3 flex -translate-x-1/2 gap-3 font-display text-2xl font-extrabold">
          {xp > 0 && (
            <span className="rounded-full px-3 py-1 text-white shadow-lg" style={{ background: accent, animation: "kup 1.6s ease-out forwards" }}>
              +{xp} XP
            </span>
          )}
          {coins > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-[#FFD23F] px-3 py-1 text-ink shadow-lg" style={{ animation: "kup 1.6s ease-out 0.35s forwards", opacity: 0 }}>
              <Coins size={20} /> +{coins}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
