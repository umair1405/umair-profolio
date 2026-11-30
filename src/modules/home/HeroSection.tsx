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
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons";
import { motion } from "framer-motion";
import { ParticleCanvas } from "@/components/animations/ParticleCanvas";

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
      className="relative min-h-[90vh] pt-36 pb-20 md:pt-44 md:pb-28 flex items-center justify-center overflow-hidden"
    >
      {/* Ambient Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[48rem] h-[26rem] bg-sky-500/[0.07] blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-1/4 w-[32rem] h-[28rem] bg-indigo-500/[0.05] blur-[130px] pointer-events-none rounded-full" />

      {/* Interactive Constellation Particle Canvas */}
      <ParticleCanvas />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-8 shadow-xs"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[11px] font-mono tracking-wider uppercase font-semibold">
            Available for Full Stack & Software Roles
          </span>
        </motion.div>

        {/* Developer Title & Main Headline */}
        <div className="space-y-4 mb-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-sky-400 font-semibold"
          >
            MOHD UMAIR ANSARI
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto"
          >
            Building Scalable Systems &{" "}
            <span className="bg-gradient-to-r from-sky-400 via-indigo-200 to-purple-400 bg-clip-text text-transparent">
              Production Web Applications.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl font-medium text-zinc-300 max-w-2xl mx-auto"
          >
            Full Stack Developer specializing in React, Next.js, Node.js, Express, PostgreSQL, MongoDB, and AWS.
          </motion.p>
        </div>

        {/* Professional Summary */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-8"
        >
          Currently engineering production web applications at{" "}
          <span className="text-white font-semibold">Stew Digital Solutions Pvt. Ltd.</span>{" "}
          with contributions across 10+ live full-stack projects, focusing on scalable REST APIs, authentication, admin dashboards, and cloud deployment.
        </motion.p>

        {/* Verifiable Credentials Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-950/80 border border-white/[0.08] text-zinc-300">
            <Briefcase className="w-3.5 h-3.5 text-sky-400" />
            <span>Stew Digital Solutions</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-950/80 border border-white/[0.08] text-zinc-300">
            <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
            <span>BE Computer Science (9.08 CGPA)</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-950/80 border border-white/[0.08] text-zinc-300">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>Mumbai, India</span>
          </div>
        </motion.div>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-all shadow-[0_0_28px_rgba(255,255,255,0.22)]"
          >
            <span>Explore 10+ Projects</span>
            <ArrowRight className="w-4 h-4" />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            href={personalInfo.resumePath}
            download
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zinc-900/90 text-zinc-200 font-medium text-sm border border-white/[0.12] hover:bg-zinc-800 hover:text-white hover:border-white/[0.22] transition-all"
          >
            <FileDown className="w-4 h-4 text-sky-400" />
            <span>Download Resume</span>
          </motion.a>

          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-zinc-900/80 text-zinc-300 font-mono text-xs border border-white/[0.08] hover:border-sky-500/40 hover:text-white transition-all cursor-pointer"
            title="Copy email to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-medium">Email Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" />
                <span>umairansari1405@gmail.com</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-4"
        >
          {personalInfo.github && (
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-zinc-950/80 border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2] hover:scale-110 transition-all"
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
              className="p-3 rounded-full bg-zinc-950/80 border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2] hover:scale-110 transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          )}
          {personalInfo.email && (
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-3 rounded-full bg-zinc-950/80 border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2] hover:scale-110 transition-all"
              aria-label="Send direct email"
            >
              <Mail className="w-4 h-4" />
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
