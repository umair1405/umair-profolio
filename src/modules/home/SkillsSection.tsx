"use client";

import { useState } from "react";
import { skillGroups } from "@/config/portfolio";
import { Wrench, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { motion, AnimatePresence } from "framer-motion";

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...skillGroups.map((g) => g.category)];

  const filteredGroups =
    selectedCategory === "All"
      ? skillGroups
      : skillGroups.filter((g) => g.category === selectedCategory);

  const getProficiencyBadge = (proficiency: string) => {
    switch (proficiency) {
      case "experienced":
        return (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.08] text-white border border-white/[0.15] font-mono">
            Experienced
          </span>
        );
      case "hands-on":
        return (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono">
            Hands-on
          </span>
        );
      case "familiar":
        return (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800/40 text-zinc-400 border border-zinc-700/40 font-mono">
            Familiar
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="skills" className="relative py-28 bg-transparent border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-zinc-300">
            <Wrench className="w-3.5 h-3.5 text-sky-400" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Architecture Stack & Tooling
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Technologies, frameworks, databases, and DevOps workflows applied across production client projects, SaaS platforms, and enterprise APIs.
          </p>

          {/* Category Filter Pills with fluid spring indicator */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer",
                    isSelected
                      ? "text-black font-semibold"
                      : "text-zinc-400 hover:text-zinc-200"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      className="absolute inset-0 rounded-full bg-white shadow-md -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {!isSelected && (
                    <span className="absolute inset-0 rounded-full bg-white/[0.04] border border-white/[0.08] -z-10" />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Skill Category Cards with layout animations */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group, idx) => (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <SpotlightCard
                  className="h-full p-6 sm:p-7 bg-zinc-950/70 border border-white/[0.08] flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-5">
                      <div>
                        <h3 className="text-base font-bold text-white tracking-tight">
                          {group.category}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-0.5">{group.description}</p>
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                        {group.proficiencyLevel}
                      </span>
                    </div>

                    {/* Skills Badges with hover spring */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {group.skills.map((skill) => (
                        <motion.div
                          key={skill.name}
                          whileHover={{ scale: 1.05, y: -1 }}
                          whileTap={{ scale: 0.97 }}
                          className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] hover:border-white/[0.2] transition-colors cursor-default"
                        >
                          <span className="text-xs font-medium text-zinc-200 group-hover:text-white transition-colors">
                            {skill.name}
                          </span>
                          {getProficiencyBadge(skill.proficiency)}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Note */}
                  <div className="mt-6 pt-3 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span>Production Tested</span>
                    <span className="text-sky-400 flex items-center gap-1">
                      Active in codebases <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
