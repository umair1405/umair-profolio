"use client";

import { useState } from "react";
import { skillGroups } from "@/config/portfolio";
import { Wrench, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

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
          <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
            Experienced
          </span>
        );
      case "hands-on":
        return (
          <span className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
            Hands-on
          </span>
        );
      case "familiar":
        return (
          <span className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-700/30 text-zinc-400 border border-zinc-600/30 font-mono">
            Familiar
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="skills" className="relative py-24 bg-[#070911] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
            <Wrench className="w-3.5 h-3.5" />
            <span>TECHNICAL SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Architectural Stack & Modern Tooling
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Technologies, frameworks, databases, and DevOps tools applied across production client projects, SaaS platforms, and enterprise APIs.
          </p>

          {/* Category Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer",
                  selectedCategory === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20 border border-blue-400/40"
                    : "bg-white/[0.04] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.08] border border-white/[0.06]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredGroups.map((group) => (
            <div
              key={group.category}
              className="p-6 rounded-2xl bg-zinc-950/50 border border-white/[0.08] hover:border-blue-500/30 transition-all duration-300 shadow-lg flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-white tracking-tight">
                      {group.category}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">{group.description}</p>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                    {group.proficiencyLevel}
                  </span>
                </div>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-blue-500/30 transition-all duration-200"
                    >
                      <span className="text-xs font-medium text-zinc-200 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      {getProficiencyBadge(skill.proficiency)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Subtle Note */}
              <div className="mt-6 pt-3 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Verified in production</span>
                <span className="text-blue-400 flex items-center gap-1">
                  Active in projects <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
