"use client";

import { personalInfo } from "@/config/portfolio";
import { GitPullRequest, GitBranch, GitCommit, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/common/Icons";

export default function GithubSection() {
  const workflowHighlights = [
    {
      title: "Feature Branch Workflows",
      description: "Structured Git branch workflows (main, develop, feature/*) ensuring isolated reviewable changes.",
      icon: <GitBranch className="w-4 h-4 text-blue-400" />,
    },
    {
      title: "Clean Semantic Commits",
      description: "Conventional commit messages with descriptive scopes, issue references, and clean histories.",
      icon: <GitCommit className="w-4 h-4 text-indigo-400" />,
    },
    {
      title: "Defensive Code Reviews",
      description: "Rigorous attention to error boundaries, type safety, API idempotency, and secrets sanitization.",
      icon: <GitPullRequest className="w-4 h-4 text-emerald-400" />,
    },
  ];

  return (
    <section className="relative py-20 bg-[#070912] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-zinc-950/70 border border-white/[0.08] p-8 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-300">
                <GithubIcon className="w-3.5 h-3.5 text-zinc-200" />
                <span>OPEN SOURCE & REPOSITORY STANDARDS</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Collaborative Git Discipline & Engineering Standards
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                Collaborating on 10+ live full-stack projects requires disciplined version control, modular code boundaries, and rigorous testing practices.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-xs sm:text-sm font-semibold text-white transition-colors group"
                >
                  <GithubIcon className="w-4 h-4 text-blue-400" />
                  <span>Explore GitHub Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>

            {/* Right Column: Workflow Features */}
            <div className="lg:col-span-5 space-y-3">
              {workflowHighlights.map((wf, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-start gap-3.5 hover:border-blue-500/30 transition-colors"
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
