"use client";

import { useState, useEffect } from "react";
import { personalInfo } from "@/config/portfolio";
import {
  ArrowRight,
  FileDown,
  Mail,
  MapPin,
  Check,
  Copy,
  Layers,
  Database,
  Cloud,
  Server,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons";
import { motion, AnimatePresence } from "framer-motion";
import { ParticleCanvas } from "@/components/animations/ParticleCanvas";
import { Hero3DVisual } from "@/components/animations/Hero3DVisual";
import { Box } from "lucide-react";

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"3d" | "architecture" | "api" | "database">("3d");

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.subtitles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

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
      className="relative min-h-[92vh] pt-32 pb-20 md:pt-40 md:pb-28 flex items-center justify-center overflow-hidden bg-radial-hero"
    >
      {/* Background micro grid */}
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />

      {/* Interactive Constellation Particle Canvas */}
      <ParticleCanvas />

      {/* Atmospheric ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[42rem] h-[24rem] bg-sky-500/[0.07] blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Heading, Role, & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] shadow-xs"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-mono tracking-wider uppercase text-zinc-300">
                {personalInfo.availabilityStatus}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08]"
            >
              Building Scalable Systems &{" "}
              <span className="bg-gradient-to-r from-sky-400 via-zinc-100 to-sky-300 bg-clip-text text-transparent">
                Production Web Applications.
              </span>
            </motion.h1>

            {/* Dynamic Role Transition */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center justify-center lg:justify-start gap-2.5 text-base sm:text-lg font-mono text-zinc-400"
            >
              <span className="text-sky-400 font-bold">$</span>
              <span>Specializing as</span>
              <div className="relative overflow-hidden inline-block h-7 w-60 sm:w-72 text-left">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="absolute inset-0 font-semibold text-white tracking-tight"
                  >
                    {personalInfo.subtitles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Professional Summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed mx-auto lg:mx-0"
            >
              Full Stack Developer at{" "}
              <span className="text-zinc-200 font-medium">Stew Digital Solutions Pvt. Ltd.</span>{" "}
              with 10+ live full-stack projects across Next.js, Node.js, Express, PostgreSQL, MongoDB, and AWS.
            </motion.p>

            {/* Location & Credentials Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-mono text-zinc-400"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-900/90 border border-white/[0.08] text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                Mumbai, Maharashtra, India
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-900/90 border border-white/[0.08] text-zinc-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                BE Computer Science (9.08 CGPA)
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all duration-200 shadow-md group cursor-pointer"
              >
                <span>Explore Featured Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-medium text-zinc-300 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] hover:text-white transition-all duration-200 cursor-pointer"
              >
                <FileDown className="w-4 h-4 text-sky-400" />
                <span>Resume</span>
              </motion.a>

              {/* Quick Copy Email Button */}
              <motion.button
                onClick={copyEmail}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-mono text-zinc-400 hover:text-zinc-200 bg-transparent hover:bg-white/[0.04] border border-transparent hover:border-white/[0.08] transition-all cursor-pointer"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Copy Email</span>
                  </>
                )}
              </motion.button>
            </motion.div>

            {/* Social Profile links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-1 flex items-center justify-center lg:justify-start gap-3"
            >
              <span className="text-xs font-mono text-zinc-600">Profiles:</span>
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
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
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              )}
              {personalInfo.email && (
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                  aria-label="Send direct email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Column: Interactive System Architecture Console */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="w-full max-w-lg rounded-2xl bg-black/90 border border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-950/80 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="text-[11px] font-mono text-zinc-400 ml-2">
                    umair-stack.config.ts
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  99.9% Uptime
                </div>
              </div>

              {/* Tab Selector */}
              <div className="flex border-b border-white/[0.08] bg-zinc-950/40 text-xs font-mono">
                <button
                  onClick={() => setActiveTab("3d")}
                  className={`flex-1 py-2 px-3 text-center transition-colors flex items-center justify-center gap-1.5 ${
                    activeTab === "3d"
                      ? "text-sky-400 bg-white/[0.06] border-b-2 border-sky-400 font-semibold"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>3D View</span>
                </button>
                <button
                  onClick={() => setActiveTab("architecture")}
                  className={`flex-1 py-2 px-3 text-center transition-colors ${
                    activeTab === "architecture"
                      ? "text-white bg-white/[0.06] border-b-2 border-sky-400"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Architecture
                </button>
                <button
                  onClick={() => setActiveTab("api")}
                  className={`flex-1 py-2 px-3 text-center transition-colors ${
                    activeTab === "api"
                      ? "text-white bg-white/[0.06] border-b-2 border-sky-400"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  API Pipeline
                </button>
                <button
                  onClick={() => setActiveTab("database")}
                  className={`flex-1 py-2 px-3 text-center transition-colors ${
                    activeTab === "database"
                      ? "text-white bg-white/[0.06] border-b-2 border-sky-400"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Database
                </button>
              </div>

              {/* Console Body */}
              <div className="p-5 font-mono text-xs leading-relaxed space-y-4">
                {activeTab === "3d" && (
                  <div className="py-2">
                    <Hero3DVisual />
                  </div>
                )}

                {activeTab === "architecture" && (
                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-zinc-950 border border-white/[0.06] space-y-2">
                      <div className="flex items-center justify-between text-zinc-400">
                        <span className="flex items-center gap-1.5 text-sky-400 font-semibold">
                          <Layers className="w-3.5 h-3.5" /> Frontend Client
                        </span>
                        <span className="text-zinc-300">Next.js 16 + React 19</span>
                      </div>
                      <p className="text-[11px] text-zinc-500">
                        Server Components, Partial Prerendering, Tailwind CSS
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-950 border border-white/[0.06] space-y-2">
                      <div className="flex items-center justify-between text-zinc-400">
                        <span className="flex items-center gap-1.5 text-indigo-400 font-semibold">
                          <Server className="w-3.5 h-3.5" /> Backend Services
                        </span>
                        <span className="text-zinc-300">Node.js + Express.js</span>
                      </div>
                      <p className="text-[11px] text-zinc-500">
                        REST APIs, JWT Auth, S3 Pre-signed Uploads, Rate Limiting
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-950 border border-white/[0.06] space-y-2">
                      <div className="flex items-center justify-between text-zinc-400">
                        <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                          <Database className="w-3.5 h-3.5" /> Persistence & Cloud
                        </span>
                        <span className="text-zinc-300">MongoDB + PostgreSQL</span>
                      </div>
                      <p className="text-[11px] text-zinc-500">
                        AWS EC2 Hosting, AWS S3 Buckets, Vercel Edge
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "api" && (
                  <div className="space-y-2 text-zinc-300">
                    <span className="text-zinc-500">{"// REST API Service Controller"}</span>
                    <pre className="text-zinc-400 text-[11px] leading-relaxed overflow-x-auto p-2 bg-zinc-950 rounded-lg border border-white/[0.05]">
                      <code>{`router.post("/api/v1/broadcast", 
  authenticateUser, 
  validateSchema(broadcastDto), 
  async (req, res) => {
    const queue = await messageQueue.dispatch({
      template: req.body.templateId,
      audience: req.body.recipients,
    });
    return res.status(202).json({
      status: "QUEUED",
      jobId: queue.id,
      timestamp: Date.now()
    });
  }
);`}</code>
                    </pre>
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1">
                      <span>Latency: ~18ms</span>
                      <span className="text-sky-400">Idempotency: Enabled</span>
                    </div>
                  </div>
                )}

                {activeTab === "database" && (
                  <div className="space-y-2 text-zinc-300">
                    <span className="text-zinc-500">{"// Relational & NoSQL Schema Integration"}</span>
                    <pre className="text-zinc-400 text-[11px] leading-relaxed overflow-x-auto p-2 bg-zinc-950 rounded-lg border border-white/[0.05]">
                      <code>{`// PostgreSQL: Karat Testing & Audit
CREATE TABLE sample_tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_id VARCHAR(64) NOT NULL,
  weight_air NUMERIC(10, 4) NOT NULL,
  weight_water NUMERIC(10, 4) NOT NULL,
  density NUMERIC(8, 4) GENERATED ALWAYS AS (...),
  karat_purity NUMERIC(6, 2) NOT NULL,
  verified_at TIMESTAMPTZ DEFAULT NOW()
);`}</code>
                    </pre>
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1">
                      <span>Transactions: ACID</span>
                      <span className="text-emerald-400">Indexes: B-Tree + Compound</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Status Footer */}
              <div className="px-4 py-2.5 bg-zinc-950/90 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <Cloud className="w-3.5 h-3.5 text-sky-400" />
                  Deployed on AWS EC2 & Vercel
                </span>
                <span className="text-zinc-400">10+ Production Deployments</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
