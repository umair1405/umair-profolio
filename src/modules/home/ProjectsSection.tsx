"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { projectsData } from "@/config/portfolio";
import {
  FolderGit2,
  ExternalLink,
  ArrowRight,
  Lock,
  CheckCircle2,
  Search,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/common/Icons";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Full Stack", "SaaS Application", "Backend / API", "Frontend / Web"];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((p) => {
      const matchesCategory = filter === "All" || p.category === filter;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesSearch =
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some((tech) => tech.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <section id="projects" className="relative py-28 bg-[#000000] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-zinc-300">
            <FolderGit2 className="w-3.5 h-3.5 text-sky-400" />
            <span>CASE STUDIES & APPLICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Featured Full-Stack Projects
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
                    ? "bg-white text-black shadow-md font-semibold"
                    : "bg-white/[0.04] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.08] border border-white/[0.08]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Interactive Search Bar */}
          <div className="pt-3 max-w-md mx-auto">
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by tech: AWS, MongoDB, Next.js, Postgres..."
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-zinc-950/90 border border-white/[0.1] focus:border-white/[0.3] text-xs sm:text-sm text-white placeholder:text-zinc-500 outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 p-1 rounded-md text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 px-1">
              <span>Showing {filteredProjects.length} of {projectsData.length} projects</span>
              {searchQuery && (
                <span className="text-sky-400">Filtering by: &quot;{searchQuery}&quot;</span>
              )}
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl bg-zinc-950/40 border border-white/[0.06] max-w-lg mx-auto space-y-3">
            <p className="text-sm text-zinc-300 font-medium">No projects matched your criteria.</p>
            <p className="text-xs text-zinc-500">
              Try searching for &quot;MongoDB&quot;, &quot;AWS&quot;, &quot;Next.js&quot;, or select &quot;All&quot;.
            </p>
            <button
              onClick={() => {
                setFilter("All");
                setSearchQuery("");
              }}
              className="px-4 py-1.5 rounded-lg text-xs font-medium text-sky-400 bg-sky-500/10 border border-sky-500/20 hover:bg-sky-500/20 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Projects Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <SpotlightCard
                key={project.id}
                className="group flex flex-col justify-between bg-zinc-950/80 border border-white/[0.09] hover:border-white/[0.22] transition-all duration-300"
              >
                {/* Card Body */}
                <div className="p-6 sm:p-7 space-y-4">
                  {/* Meta Bar */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-white/[0.06] text-zinc-200 border border-white/[0.1]">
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
                        Client System
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Key Features Overview */}
                  <div className="pt-2 space-y-2">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      Core Functionality:
                    </h4>
                    <ul className="space-y-1.5">
                      {project.keyFeatures.slice(0, 3).map((feat, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-zinc-300 flex items-start gap-2 leading-tight"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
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
                        className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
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
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-sky-400 transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
