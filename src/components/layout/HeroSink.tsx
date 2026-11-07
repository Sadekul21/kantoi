"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useSyncExternalStore, type ReactNode } from "react";

// True on laptop/desktop screens (1024px and wider).
function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(min-width: 1024px)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );
}

// On desktop, the hero slowly sinks and fades as you scroll down.
// On phones and tablets the hero is taller than the screen, so we keep it
// sharp — otherwise the mascot would already look faded when you reach it.
export default function HeroSink({ children }: { children: ReactNode }) {
  const isDesktop = useIsDesktop();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 640], [0, 120]);
  const scale = useTransform(scrollY, [0, 640], [1, 0.94]);
  const opacity = useTransform(scrollY, [0, 640], [1, 0.4]);

  if (!isDesktop) return <div>{children}</div>;
  return <motion.div style={{ y, scale, opacity }}>{children}</motion.div>;
}
