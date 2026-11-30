"use client";

import { personalInfo } from "@/config/portfolio";
import { GitPullRequest, GitBranch, GitCommit, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/common/Icons";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { motion } from "framer-motion";

export default function GithubSection() {
  const workflowHighlights = [
    {
      title: "Feature Branch Workflows",
      description: "Structured Git branch workflows (main, develop, feature/*) ensuring isolated reviewable changes.",
      icon: <GitBranch className="w-4 h-4 text-sky-400" />,
    },
    {
      title: "Clean Semantic Commits",
      description: "Conventional commit messages with descriptive scopes, issue references, and clean histories.",
      icon: <GitCommit className="w-4 h-4 text-white" />,
    },
    {
      title: "Defensive Code Reviews",
      description: "Rigorous attention to error boundaries, type safety, API idempotency, and secrets sanitization.",
      icon: <GitPullRequest className="w-4 h-4 text-emerald-400" />,
    },
  ];

  return (
    <section className="relative py-20 bg-transparent border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <SpotlightCard className="p-8 sm:p-10 bg-zinc-950/80 border border-white/[0.1] shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-300">
                  <GithubIcon className="w-3.5 h-3.5 text-zinc-200" />
                  <span>REPOSITORY & WORKFLOW STANDARDS</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Collaborative Git Discipline & Engineering Standards
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                  Collaborating on 10+ live full-stack projects requires disciplined version control, modular code boundaries, and rigorous testing practices.
                </p>

                <div className="pt-2 flex flex-wrap gap-4">
                  <motion.a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-zinc-200 text-xs sm:text-sm font-semibold transition-colors group cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4 text-black" />
                    <span>Explore GitHub Profile</span>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-black transition-colors" />
                  </motion.a>
                </div>
              </div>

              {/* Right Column: Workflow Features */}
              <div className="lg:col-span-5 space-y-3">
                {workflowHighlights.map((wf, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-3.5 hover:border-white/[0.15] transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-white/[0.04] shrink-0">{wf.icon}</div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-zinc-200">
                        {wf.title}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                        {wf.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
