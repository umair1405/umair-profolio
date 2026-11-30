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
  ArrowUpRight,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { motion } from "framer-motion";

export default function AboutSection() {
  const competencies = [
    {
      title: "Frontend Engineering",
      description: "Building responsive, component-driven client applications in React and Next.js with clean Tailwind styling.",
      icon: <Layers className="w-5 h-5 text-sky-400" />,
    },
    {
      title: "Backend & API Architecture",
      description: "Developing resilient Node.js and Express microservices, REST APIs, and event-driven webhooks.",
      icon: <Server className="w-5 h-5 text-white" />,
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
      icon: <Code2 className="w-5 h-5 text-zinc-300" />,
    },
  ];

  return (
    <section id="about" className="relative py-28 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>ENGINEERING PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Engineering Full-Stack Systems with Practical Impact
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            A developer driven by software architecture, production reliability, and building real-world applications that solve concrete business challenges.
          </p>
        </motion.div>

        {/* Narrative & Profile Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Biography Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 text-zinc-300 leading-relaxed"
          >
            {personalInfo.aboutText.map((paragraph, index) => (
              <p key={index} className="text-base text-zinc-300/90 leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                Core Engineering Standards:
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
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="p-6 sm:p-7 space-y-5 bg-zinc-950/80 border border-white/[0.1]">
              <h3 className="text-base font-semibold text-white pb-3 border-b border-white/[0.08] flex items-center justify-between">
                <span>Developer Profile</span>
                <span className="text-xs font-mono text-sky-400">Mumbai, IN</span>
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm font-mono">
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Current Role:</span>
                  <span className="text-zinc-200 font-medium text-right font-sans">
                    Full Stack Developer
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Company:</span>
                  <span className="text-zinc-200 font-medium text-right font-sans">
                    Stew Digital Solutions Pvt. Ltd.
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Education:</span>
                  <span className="text-zinc-200 font-medium text-right font-sans">
                    B.E. Computer Science (9.08 CGPA)
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Institution:</span>
                  <span className="text-zinc-200 font-medium text-right font-sans">
                    M. H. Saboo Siddik COE
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Certifications:</span>
                  <span className="text-zinc-200 font-medium text-right font-sans">
                    AWS Academy Graduate (x2)
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-500">Status:</span>
                  <span className="text-emerald-400 font-medium text-right flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                    Open to Opportunities
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer"
                >
                  <span>Request Full Technical Interview</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.a>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Competencies Grid */}
        <div className="pt-6">
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-lg font-bold text-white mb-6 tracking-tight"
          >
            Key Technical Competencies
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {competencies.map((comp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
              >
                <SpotlightCard
                  className="h-full p-5 bg-zinc-950/60 border border-white/[0.07] hover:border-white/[0.16] transition-colors"
                >
                  <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] w-fit mb-3">
                    {comp.icon}
                  </div>
                  <h4 className="text-sm font-semibold text-zinc-100">
                    {comp.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                    {comp.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
