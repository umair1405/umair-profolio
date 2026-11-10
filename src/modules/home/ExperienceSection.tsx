"use client";

import { experienceData } from "@/config/portfolio";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-28 bg-[#000000] border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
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
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Axis */}
          <div className="absolute left-4 sm:left-8 top-6 bottom-6 w-px bg-gradient-to-b from-sky-400 via-white/20 to-transparent" />

          {experienceData.map((item) => (
            <div key={item.id} className="relative pl-12 sm:pl-20 pb-12 group">
              {/* Timeline Node Icon */}
              <div className="absolute left-2.5 sm:left-6.5 top-2 flex items-center justify-center w-5 h-5 rounded-full bg-black border-2 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.5)]">
                <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              </div>

              {/* Experience Card */}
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
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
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
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium font-mono text-zinc-200 bg-white/[0.04] border border-white/[0.08]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
