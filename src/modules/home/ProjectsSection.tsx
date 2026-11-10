"use client";

import { useState } from "react";
import Link from "next/link";
import { projectsData } from "@/config/portfolio";
import {
  FolderGit2,
  ExternalLink,
  ArrowRight,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon } from "@/components/common/Icons";
import { cn } from "@/lib/utils";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Full Stack", "SaaS Application", "Backend / API", "Frontend / Web"];

  const filteredProjects =
    filter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 bg-[#070a12] border-t border-white/[0.08]">
      {/* Background ambient lighting */}
      <div className="ambient-glow top-1/4 left-1/4 w-96 h-96 bg-blue-600/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PRODUCTION & PORTFOLIO PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured Full-Stack Case Studies
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Real enterprise solutions, business SaaS platforms, high-throughput APIs, and responsive customer interfaces built with production rigor.
          </p>

          {/* Category Filters */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer",
                  filter === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20 border border-blue-400/40"
                    : "bg-white/[0.04] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.08] border border-white/[0.06]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl bg-zinc-950/60 border border-white/[0.08] hover:border-blue-500/40 transition-all duration-300 overflow-hidden shadow-xl hover:-translate-y-1"
            >
              {/* Card Body */}
              <div className="p-6 sm:p-7 space-y-4">
                {/* Meta Bar */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {project.category}
                  </span>

                  {project.isLiveDemoAvailable && project.liveUrl ? (
                    <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Website
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 bg-white/[0.02] px-2 py-0.5 rounded border border-white/[0.05]">
                      <Lock className="w-3 h-3" />
                      Internal / Client System
                    </span>
                  )}
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                {/* Key Features Overview */}
                <div className="pt-2 space-y-2">
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Key Functionality:
                  </h4>
                  <ul className="space-y-1.5">
                    {project.keyFeatures.slice(0, 3).map((feat, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-zinc-300 flex items-start gap-2 leading-tight"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-zinc-300 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 sm:px-6 bg-white/[0.02] border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                      title="Open live production website"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Site</span>
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-zinc-500">
                      Client-Hosted
                    </span>
                  )}

                  {project.isRepoPublic && project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-zinc-600">
                      Private Codebase
                    </span>
                  )}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 hover:text-white group-hover:text-blue-400 transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
