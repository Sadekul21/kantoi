"use client";

import { motion } from "framer-motion";

// The red "KANTOI!" stamp that slams onto the screen when you catch a lie.
export default function KantoiStamp({ className = "" }: { className?: string }) {
  return (
    <motion.span
      initial={{ scale: 2.4, opacity: 0, rotate: -20 }}
      animate={{ scale: 1, opacity: 1, rotate: -8 }}
      transition={{ type: "spring", stiffness: 420, damping: 16 }}
      className={`pointer-events-none inline-block rounded-lg border-[3px] border-orange-dark bg-white px-3 py-0.5 font-logo text-xl font-bold text-orange-dark shadow-md ${className}`}
    >
      KANTOI!
    </motion.span>
  );
}
