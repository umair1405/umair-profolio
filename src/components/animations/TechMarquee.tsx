"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Cloud,
  Layers,
  Zap,
  Cpu,
  Boxes,
  Workflow,
  Sparkles,
} from "lucide-react";

const techItems = [
  { name: "Next.js 16", icon: Zap, color: "text-white" },
  { name: "React 19", icon: Code2, color: "text-sky-400" },
  { name: "TypeScript", icon: Code2, color: "text-blue-400" },
  { name: "Node.js", icon: Server, color: "text-emerald-400" },
  { name: "Express.js", icon: Server, color: "text-zinc-300" },
  { name: "PostgreSQL", icon: Database, color: "text-indigo-400" },
  { name: "MongoDB", icon: Database, color: "text-emerald-500" },
  { name: "AWS S3 / EC2", icon: Cloud, color: "text-amber-400" },
  { name: "Tailwind CSS", icon: Sparkles, color: "text-cyan-400" },
  { name: "REST APIs", icon: Workflow, color: "text-violet-400" },
  { name: "Prisma & Drizzle", icon: Layers, color: "text-teal-400" },
  { name: "Docker & Linux", icon: Boxes, color: "text-blue-500" },
  { name: "Redis Caching", icon: Cpu, color: "text-red-400" },
];

export function TechMarquee() {
  return (
    <div className="relative w-full py-8 overflow-hidden border-y border-zinc-200 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-black/40 backdrop-blur-md">
      {/* Subtle edge fades */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-white dark:from-black to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-white dark:from-black to-transparent z-10" />

      <div className="flex select-none">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 32,
            repeat: Infinity,
          }}
          className="flex flex-shrink-0 items-center gap-6 pr-6"
        >
          {[...techItems, ...techItems].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group flex items-center gap-3 px-5 py-2.5 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white/70 dark:bg-zinc-900/60 backdrop-blur-sm transition-all duration-300 hover:border-sky-500/50 hover:bg-sky-500/[0.05] hover:scale-105"
              >
                <Icon
                  size={16}
                  className={`${item.color} transition-transform duration-300 group-hover:rotate-12`}
                />
                <span className="text-xs font-mono font-medium tracking-wide text-zinc-700 dark:text-zinc-300 group-hover:text-sky-400">
                  {item.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
