"use client";

import { useState } from "react";
import { personalInfo } from "@/config/portfolio";
import {
  ArrowRight,
  FileDown,
  Mail,
  MapPin,
  Check,
  Copy,
  GraduationCap,
  Briefcase,
  Layers,
  Database,
  Cloud,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons";
import { motion } from "framer-motion";
import { ParticleCanvas } from "@/components/animations/ParticleCanvas";
import { Hero3DVisual } from "@/components/animations/Hero3DVisual";

export default function HeroSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (personalInfo.email) {
      navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-28 pb-20 md:pt-36 md:pb-28 flex items-center justify-center overflow-hidden bg-radial-hero"
    >
      {/* Background micro grid */}
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />

      {/* Interactive Constellation Particle Canvas */}
      <ParticleCanvas />

      {/* Atmospheric ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[46rem] h-[26rem] bg-sky-500/[0.08] blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[30rem] h-[30rem] bg-indigo-500/[0.06] blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Authoritative Heading, Proof, & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shadow-sm"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-mono tracking-wider uppercase font-semibold">
                Available for Full Stack & Software Roles
              </span>
            </motion.div>

            {/* Developer Identity & Headline */}
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-sky-400 font-semibold"
              >
                MOHD UMAIR ANSARI
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08]"
              >
                Building Scalable Systems &{" "}
                <span className="bg-gradient-to-r from-sky-400 via-indigo-200 to-purple-400 bg-clip-text text-transparent">
                  Production Web Apps.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl font-medium text-zinc-300"
              >
                Full Stack Developer • Next.js, Node.js, PostgreSQL, MongoDB & AWS
              </motion.p>
            </div>

            {/* Verifiable Credentials & Summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed mx-auto lg:mx-0"
            >
              Currently engineering full-stack products at{" "}
              <span className="text-white font-semibold">Stew Digital Solutions Pvt. Ltd.</span>{" "}
              with 10+ live projects. Specializing in high-throughput REST APIs, auth systems, admin dashboards, and cloud deployment.
            </motion.p>

            {/* Verifiable Credential Badges */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-mono"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                <Briefcase className="w-3.5 h-3.5 text-sky-400" />
                <span>Stew Digital Solutions</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                <span>BE Computer Science (9.08 CGPA)</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>Mumbai, India</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-all shadow-[0_0_24px_rgba(255,255,255,0.25)]"
              >
                <span>Explore 10+ Projects</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href={personalInfo.resumePath}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-zinc-900/90 text-zinc-200 font-medium text-sm border border-white/[0.12] hover:bg-zinc-800 hover:text-white hover:border-white/[0.2] transition-all"
              >
                <FileDown className="w-4 h-4 text-sky-400" />
                <span>Download Resume</span>
              </motion.a>

              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-zinc-900/80 text-zinc-400 font-mono text-xs border border-white/[0.08] hover:border-sky-500/30 hover:text-white transition-all cursor-pointer"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    <span>umairansari1405@gmail.com</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center justify-center lg:justify-start gap-4 pt-1"
            >
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-zinc-900/80 border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2] hover:scale-110 transition-all"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-zinc-900/80 border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2] hover:scale-110 transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              )}
              {personalInfo.email && (
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="p-2.5 rounded-full bg-zinc-900/80 border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2] hover:scale-110 transition-all"
                  aria-label="Send direct email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Column: Frameless 3D Holographic Particle Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <Hero3DVisual />

            {/* Quick architectural capability pill strip */}
            <div className="w-full max-w-md grid grid-cols-3 gap-2.5 mt-2">
              <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/[0.08] text-center">
                <Layers className="w-3.5 h-3.5 text-sky-400 mx-auto mb-1" />
                <p className="text-[10px] font-mono text-zinc-500 uppercase">Frontend</p>
                <p className="text-xs font-semibold text-zinc-200">Next.js 16</p>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/[0.08] text-center">
                <Database className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-1" />
                <p className="text-[10px] font-mono text-zinc-500 uppercase">Backend</p>
                <p className="text-xs font-semibold text-zinc-200">Node / Express</p>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/[0.08] text-center">
                <Cloud className="w-3.5 h-3.5 text-purple-400 mx-auto mb-1" />
                <p className="text-[10px] font-mono text-zinc-500 uppercase">Cloud</p>
                <p className="text-xs font-semibold text-zinc-200">AWS EC2 & S3</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
