"use client";

import React from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

export const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

interface SectionHeaderProps {
  badge: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer}
      className={`text-center max-w-3xl mx-auto mb-16 space-y-3 ${className}`}
    >
      <motion.div variants={fadeIn} className="inline-block">
        {badge}
      </motion.div>
      <motion.h2
        variants={fadeIn}
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
      >
        {title}
      </motion.h2>
      <motion.p
        variants={fadeIn}
        className="text-sm sm:text-base text-zinc-400 leading-relaxed"
      >
        {description}
      </motion.p>
    </motion.div>
  );
}

export { motion, AnimatePresence };
