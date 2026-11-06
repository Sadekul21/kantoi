"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";

// As you scroll down, the hero slowly sinks, shrinks a little and fades.
export default function HeroSink({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 640], [0, 140]);
  const scale = useTransform(scrollY, [0, 640], [1, 0.92]);
  const opacity = useTransform(scrollY, [0, 640], [1, 0.25]);

  return <motion.div style={{ y, scale, opacity }}>{children}</motion.div>;
}
