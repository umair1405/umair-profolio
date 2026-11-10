import { notFound } from "next/navigation";
import Link from "next/link";
import { projectsData, personalInfo } from "@/config/portfolio";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  Cpu,
  Lock,
  Sparkles,
} from "lucide-react";
import { GithubIcon } from "@/components/common/Icons";
import type { Metadata } from "next";

export const instant = false;

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study | ${personalInfo.name}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${personalInfo.name}`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-zinc-100">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Breadcrumb / Back button */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Featured Projects</span>
          </Link>
        </div>

        {/* Project Header */}
        <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4 pb-8 border-b border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-white/[0.06] text-white border border-white/[0.12]">
                {project.category}
              </span>
              {project.isLiveDemoAvailable && project.liveUrl ? (
                <span className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Production System
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 bg-white/[0.03] px-2.5 py-1 rounded-full border border-white/[0.06]">
                  <Lock className="w-3.5 h-3.5 text-zinc-500" />
                  Internal Client Project
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl text-zinc-300 max-w-3xl leading-relaxed">
              {project.tagline}
            </p>

            {/* Links CTA */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black text-xs sm:text-sm font-semibold transition-all shadow-md"
                >
                  <ExternalLink className="w-4 h-4 text-black" />
                  <span>Visit Production Website</span>
                </a>
              )}

              {project.isRepoPublic && project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-white text-xs sm:text-sm font-medium transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              ) : (
                <span className="text-xs font-mono text-zinc-500 bg-zinc-950 px-3.5 py-2 rounded-full border border-white/[0.06]">
                  Proprietary / Client-Restricted Codebase
                </span>
              )}
            </div>
          </div>

          {/* Technology Stack Grid */}
          <section className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Technology Architecture & Libraries
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium font-mono text-zinc-200 bg-zinc-900 border border-white/[0.08]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Overview & Problem Statement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-3">
              <div className="flex items-center gap-2 text-sky-400">
                <Layers className="w-5 h-5" />
                <h2 className="text-base font-bold text-white tracking-tight">
                  Project Overview
                </h2>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {project.description}
              </p>
            </section>

            <section className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.08] space-y-3">
              <div className="flex items-center gap-2 text-zinc-300">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h2 className="text-base font-bold text-white tracking-tight">
                  Problem Statement
                </h2>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {project.problemStatement}
              </p>
            </section>
          </div>

          {/* My Engineering Contribution */}
          <section className="p-6 sm:p-8 rounded-2xl bg-zinc-950/90 border border-white/[0.12] space-y-3">
            <div className="flex items-center gap-2 text-sky-400">
              <Sparkles className="w-5 h-5" />
              <h2 className="text-lg font-bold text-white tracking-tight">
                My Direct Contribution & Responsibilities
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
              {project.myContribution}
            </p>
          </section>

          {/* Technical Implementation Breakdown */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <Cpu className="w-5 h-5 text-sky-400" />
              <span>Technical Implementation Architecture</span>
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {project.technicalImplementation.map((impl, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-zinc-950/40 border border-white/[0.06] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-zinc-300 leading-relaxed">{impl}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Features List */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-white tracking-tight">
              Core Capabilities & Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-zinc-950/40 border border-white/[0.06] flex items-center gap-3 text-xs sm:text-sm text-zinc-300"
                >
                  <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Challenges & Solutions */}
          {project.challengesAndSolutions && project.challengesAndSolutions.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-400" />
                <span>Engineering Challenges & How I Solved Them</span>
              </h2>
              <div className="space-y-4">
                {project.challengesAndSolutions.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-zinc-950/60 border border-white/[0.08] space-y-3"
                  >
                    <div>
                      <span className="text-[11px] font-mono font-semibold uppercase text-amber-400 block mb-1">
                        Challenge #{idx + 1}
                      </span>
                      <p className="text-sm font-semibold text-zinc-200">
                        {item.challenge}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-white/[0.06]">
                      <span className="text-[11px] font-mono font-semibold uppercase text-emerald-400 block mb-1">
                        Architectural Solution
                      </span>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Footer Navigation */}
          <div className="pt-8 border-t border-white/[0.08] flex items-center justify-between">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all projects</span>
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black text-xs sm:text-sm font-semibold transition-all shadow-md"
            >
              <span>Discuss this architecture</span>
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
