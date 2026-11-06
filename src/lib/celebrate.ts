"use client";

import confetti from "canvas-confetti";

// A short burst of confetti in KANTOI! colours when someone catches a lie.
export function celebrate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  confetti({
    particleCount: 90,
    spread: 75,
    origin: { y: 0.65 },
    colors: ["#FF6B2C", "#FFD23F", "#5EEAD4", "#9D174D", "#15803D"],
  });
}
