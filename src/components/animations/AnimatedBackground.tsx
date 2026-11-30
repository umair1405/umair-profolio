"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Primary Ambient Drifting Orb 1 */}
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/4 w-[520px] h-[520px] rounded-full bg-sky-500/[0.14] dark:bg-sky-500/[0.1] blur-[120px]"
      />

      {/* Ambient Drifting Orb 2 */}
      <motion.div
        animate={{
          x: [0, -70, 50, 0],
          y: [0, 80, -50, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-2/3 right-1/4 w-[540px] h-[540px] rounded-full bg-indigo-500/[0.12] dark:bg-indigo-500/[0.09] blur-[140px]"
      />

      {/* Ambient Drifting Orb 3 (Near Hero) */}
      <motion.div
        animate={{
          x: [0, 50, -60, 0],
          y: [0, 60, -40, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-10 right-1/3 w-[420px] h-[420px] rounded-full bg-cyan-400/[0.12] dark:bg-cyan-400/[0.08] blur-[100px]"
      />
    </div>
  );
}
