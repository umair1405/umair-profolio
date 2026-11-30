"use client";

import { experienceData } from "@/config/portfolio";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { motion } from "framer-motion";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-28 bg-transparent border-t border-white/[0.08] overflow-hidden">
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
            <Briefcase className="w-3.5 h-3.5 text-sky-400" />
            <span>PRODUCTION EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Career Timeline & Contributions
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Real-world full-stack development contributions across client applications, multi-tenant SaaS dashboards, and cloud deployments.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Axis with Animated Filling */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-4 sm:left-8 top-6 bottom-6 w-[2px] bg-gradient-to-b from-sky-400 via-indigo-500/50 to-transparent origin-top"
          />

          {experienceData.map((item, index) => (
            <div key={item.id} className="relative pl-12 sm:pl-20 pb-12 group">
              {/* Timeline Node Icon with Pulsing Radar Ring */}
              <div className="absolute left-2.5 sm:left-6.5 top-2 flex items-center justify-center w-5 h-5 rounded-full bg-black border-2 border-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.6)]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-60" />
                <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              </div>

              {/* Experience Card */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 15 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard className="p-6 sm:p-8 bg-zinc-950/80 border border-white/[0.1] shadow-2xl">
                  {/* Header Information */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/[0.06]">
                    <div>
                      <span className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.06] text-white border border-white/[0.12] mb-2">
                        Full-Time Role
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-sky-400 mt-0.5">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 text-xs font-mono text-zinc-400">
                      <span className="flex items-center gap-1.5 bg-white/[0.04] px-3 py-1 rounded-md border border-white/[0.08] text-zinc-200">
                        <Calendar className="w-3.5 h-3.5 text-sky-400" />
                        {item.period.start} – {item.period.end}
                      </span>
                      <span className="flex items-center gap-1.5 text-zinc-500">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="mt-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Key Responsibilities */}
                  <div className="mt-6 space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Primary Responsibilities & Workflows:
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {item.responsibilities.map((resp, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: idx * 0.04 }}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Production Impact Highlights */}
                  <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                    <h4 className="text-xs font-mono text-zinc-300 uppercase tracking-wider mb-2">
                      Key Highlights
                    </h4>
                    <ul className="space-y-1.5">
                      {item.keyAchievements.map((achieve, idx) => (
                        <li key={idx} className="text-xs text-zinc-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                          <span>{achieve}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Stack Tags */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06]">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                      Technologies Applied in Production:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.techStack.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ scale: 1.05 }}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium font-mono text-zinc-200 bg-white/[0.04] border border-white/[0.08] cursor-default"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
