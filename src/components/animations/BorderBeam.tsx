"use client";

import { motion } from "framer-motion";

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}

export function BorderBeam({
  className = "",
  size = 180,
  duration = 8,
  colorFrom = "#38bdf8",
  colorTo = "#818cf8",
}: BorderBeamProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden ${className}`}>
      <motion.div
        className="absolute -inset-[100%] rounded-[inherit] opacity-75"
        style={{
          background: `conic-gradient(from 0deg, transparent 0 320deg, ${colorFrom} 340deg, ${colorTo} 360deg)`,
        }}
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration,
        }}
      />
      <div className="absolute inset-[1px] rounded-[inherit] bg-zinc-950/90 -z-0" />
    </div>
  );
}
