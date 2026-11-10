"use client";

import { useState, useEffect } from "react";
import { personalInfo } from "@/config/portfolio";
import {
  ArrowRight,
  FileDown,
  Mail,
  MapPin,
  Terminal,
  Sparkles,
  Layers,
  Database,
  Cloud,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.subtitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 md:py-36 flex items-center justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Background ambient lighting */}
      <div className="ambient-glow -top-20 left-1/4 w-[32rem] h-[32rem] bg-blue-600/15" />
      <div className="ambient-glow top-1/3 -right-20 w-[28rem] h-[28rem] bg-indigo-600/15" />
      <div className="ambient-glow -bottom-20 left-1/2 -translate-x-1/2 w-[36rem] h-[20rem] bg-purple-600/10" />

      {/* Subtle radial vignette */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_0%,#06080e_75%] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Availability Pill & Greeting */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono font-medium tracking-wide text-zinc-300">
                HELLO, I&apos;M UMAIR ANSARI
              </span>
              <span className="text-zinc-600 hidden sm:inline">•</span>
              <span className="text-xs text-blue-400 hidden sm:inline font-mono">
                {personalInfo.availabilityStatus}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              Building Digital Experiences That{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                Solve Real-World Problems.
              </span>
            </h1>

            {/* Dynamic Role Animator */}
            <div className="h-8 flex items-center justify-center lg:justify-start gap-2 text-base sm:text-lg font-mono text-zinc-300">
              <span className="text-blue-400 font-semibold">&gt;</span>
              <span className="text-zinc-400">Specialized as</span>
              <div className="relative overflow-hidden inline-block h-8 w-64 sm:w-80 text-left">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="absolute inset-0 font-semibold text-blue-400 underline decoration-blue-500/40 underline-offset-4"
                  >
                    {personalInfo.subtitles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Professional Description */}
            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              {personalInfo.bio}
            </p>

            {/* Location & Quick Meta */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-1.5 bg-zinc-900/60 px-3 py-1 rounded-lg border border-white/[0.06]">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>
                  {personalInfo.location.city}, {personalInfo.location.country}
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-zinc-900/60 px-3 py-1 rounded-lg border border-white/[0.06]">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>10+ Production Projects Contributed</span>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-500/25 border border-blue-400/30 group"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>

              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-zinc-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-zinc-400/40 transition-all duration-200 hover:text-white"
              >
                <FileDown className="w-4 h-4 text-blue-400" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs text-zinc-500 font-mono">Connect:</span>
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-zinc-900/80 border border-white/[0.06] text-zinc-400 hover:text-white hover:border-blue-500/40 transition-colors"
                  aria-label="GitHub profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-zinc-900/80 border border-white/[0.06] text-zinc-400 hover:text-white hover:border-blue-500/40 transition-colors"
                  aria-label="LinkedIn profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              )}
              {personalInfo.email && (
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="p-2 rounded-lg bg-zinc-900/80 border border-white/[0.06] text-zinc-400 hover:text-white hover:border-blue-500/40 transition-colors"
                  aria-label="Send email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Technical Card / Visual Architecture Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative background border glow */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600/30 via-indigo-600/30 to-purple-600/30 blur-xl opacity-60" />

              {/* Technical Profile Showcase Card */}
              <div className="relative rounded-2xl bg-zinc-950/80 border border-white/[0.1] backdrop-blur-xl p-6 sm:p-7 shadow-2xl space-y-6">
                {/* Header bar */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="text-xs font-mono text-zinc-500 ml-2">umair.config.ts</span>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    Production Ready
                  </span>
                </div>

                {/* Developer Profile Info */}
                <div className="flex items-center gap-4">
                  <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white font-bold text-2xl shadow-lg shadow-blue-500/30 border border-white/20">
                    UA
                    <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-zinc-950" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white tracking-tight">
                      {personalInfo.fullName}
                    </h3>
                    <p className="text-xs text-blue-400 font-mono">
                      Stew Digital Solutions Pvt. Ltd.
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Full Stack Developer • Mumbai
                    </p>
                  </div>
                </div>

                {/* Live Architecture Matrix */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-blue-400" /> Frontend
                    </span>
                    <span className="text-zinc-200">Next.js • React • Tailwind</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-indigo-400" /> Backend
                    </span>
                    <span className="text-zinc-200">Node.js • Express • REST</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-emerald-400" /> Databases
                    </span>
                    <span className="text-zinc-200">MongoDB • PostgreSQL</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <Cloud className="w-3.5 h-3.5 text-sky-400" /> Cloud & DevOps
                    </span>
                    <span className="text-zinc-200">AWS S3 • EC2 • Vercel</span>
                  </div>
                </div>

                {/* Live Engineering Status */}
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs text-zinc-300 font-medium">Full Stack Architecture</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400">
                    10+ Live Projects
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
