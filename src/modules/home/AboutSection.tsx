"use client";

import { personalInfo } from "@/config/portfolio";
import {
  CheckCircle2,
  Server,
  Database,
  Cloud,
  Code2,
  Lock,
  Layers,
  Sparkles,
} from "lucide-react";

export default function AboutSection() {
  const competencies = [
    {
      title: "Frontend Engineering",
      description: "Building responsive, component-driven client applications in React and Next.js with clean Tailwind styling.",
      icon: <Layers className="w-5 h-5 text-blue-400" />,
    },
    {
      title: "Backend & API Architecture",
      description: "Developing resilient Node.js and Express microservices, REST APIs, and event-driven webhooks.",
      icon: <Server className="w-5 h-5 text-indigo-400" />,
    },
    {
      title: "Relational & NoSQL Data",
      description: "Designing robust schemas, query indexes, and validation rules across MongoDB and PostgreSQL.",
      icon: <Database className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: "Auth & Security Protocols",
      description: "Implementing JWT authentication, session handling, password hashing, and role-based permissions.",
      icon: <Lock className="w-5 h-5 text-amber-400" />,
    },
    {
      title: "Cloud & Storage Integration",
      description: "Provisioning AWS EC2 computing, Vercel deployments, and AWS S3 secure multipart uploads.",
      icon: <Cloud className="w-5 h-5 text-sky-400" />,
    },
    {
      title: "Collaborative Git Workflows",
      description: "Writing maintainable, modular code, executing peer code reviews, and debugging production issues.",
      icon: <Code2 className="w-5 h-5 text-purple-400" />,
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#06080e] overflow-hidden">
      {/* Background glow */}
      <div className="ambient-glow top-1/2 left-0 w-80 h-80 bg-blue-600/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Engineering Full-Stack Systems with Practical Impact
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            A developer driven by software architecture, production reliability, and building real-world applications that solve concrete business challenges.
          </p>
        </div>

        {/* Narrative & Profile Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Biography Text */}
          <div className="lg:col-span-7 space-y-5 text-zinc-300 leading-relaxed">
            {personalInfo.aboutText.map((paragraph, index) => (
              <p key={index} className="text-base text-zinc-300/90 leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-200 mb-3">
                Core Engineering Philosophies:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  "Clean, modular code architecture",
                  "Performance and responsiveness first",
                  "Strict type safety with TypeScript",
                  "Defensive input validation & error handling",
                  "Scalable REST API contracts",
                  "Continuous learning & tech adaptability",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-zinc-950/60 border border-white/[0.08] p-6 space-y-5 shadow-xl">
              <h3 className="text-base font-semibold text-white pb-3 border-b border-white/[0.08] flex items-center justify-between">
                <span>Developer Profile</span>
                <span className="text-xs font-mono text-blue-400">Mumbai, IN</span>
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-400">Current Role:</span>
                  <span className="text-zinc-200 font-medium text-right">
                    Full Stack Developer
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-400">Company:</span>
                  <span className="text-zinc-200 font-medium text-right">
                    Stew Digital Solutions Pvt. Ltd.
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-400">Education:</span>
                  <span className="text-zinc-200 font-medium text-right">
                    B.E. Computer Science (9.08 CGPA)
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-400">Institution:</span>
                  <span className="text-zinc-200 font-medium text-right">
                    M. H. Saboo Siddik COE
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-400">Certifications:</span>
                  <span className="text-zinc-200 font-medium text-right">
                    AWS Academy Graduate (x2)
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-400">Availability:</span>
                  <span className="text-emerald-400 font-medium text-right flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                    Ready for Opportunities
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  <span>Request Full Technical Interview</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Competencies Grid */}
        <div className="pt-6">
          <h3 className="text-lg font-semibold text-white mb-6 tracking-tight">
            Key Technical Competencies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {competencies.map((comp, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-zinc-950/40 border border-white/[0.06] hover:border-blue-500/30 transition-all duration-200 group"
              >
                <div className="p-2 rounded-lg bg-white/[0.04] w-fit mb-3 group-hover:bg-blue-500/10 transition-colors">
                  {comp.icon}
                </div>
                <h4 className="text-sm font-semibold text-zinc-100 group-hover:text-blue-400 transition-colors">
                  {comp.title}
                </h4>
                <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                  {comp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
