"use client";

import { educationData, certificationsData } from "@/config/portfolio";
import { GraduationCap, Award, ShieldCheck, Calendar, MapPin, ExternalLink } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { motion } from "framer-motion";

export default function EducationSection() {
  return (
    <section id="education" className="relative py-28 bg-transparent border-t border-white/[0.08]">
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
            <GraduationCap className="w-3.5 h-3.5 text-sky-400" />
            <span>FOUNDATIONS & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Education & AWS Certifications
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Rigorous computer science curriculum, sustained academic performance, and specialized cloud foundation coursework.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 pb-2">
              <GraduationCap className="w-5 h-5 text-sky-400" />
              <h3 className="text-lg font-bold text-white tracking-tight">
                Academic Background
              </h3>
            </div>

            <div className="space-y-4">
              {educationData.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                >
                  <SpotlightCard
                    className="p-6 sm:p-7 bg-zinc-950/70 border border-white/[0.09]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                      <div>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/[0.05] text-zinc-300 border border-white/[0.1]">
                          {edu.period}
                        </span>
                        <h4 className="text-lg font-bold text-white mt-2 tracking-tight">
                          {edu.degree}
                        </h4>
                        <p className="text-sm font-medium text-sky-400 mt-0.5">
                          {edu.field}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <span className="text-3xl font-mono font-extrabold text-emerald-400">
                          {idx === 0 ? (
                            <AnimatedCounter value={9.08} decimals={2} />
                          ) : (
                            <AnimatedCounter value={84.34} decimals={2} />
                          )}
                          {idx === 1 && "%"}
                        </span>
                        <span className="text-xs font-mono text-zinc-500 block">
                          {edu.scoreLabel}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-400">
                      <div>
                        <span className="font-semibold text-zinc-200">{edu.institution}</span>
                        {edu.university && (
                          <span className="text-zinc-500 block sm:inline sm:ml-1">
                            • {edu.university}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-zinc-500 font-mono">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 pb-2">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white tracking-tight">
                Verified Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {certificationsData.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                >
                  <SpotlightCard
                    className="p-5 sm:p-6 bg-zinc-950/70 border border-white/[0.09] space-y-3"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-amber-400 shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white leading-snug">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-zinc-400 mt-1">{cert.issuer}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                      <span className="flex items-center gap-1 text-zinc-500">
                        <Calendar className="w-3.5 h-3.5 text-sky-400" />
                        {cert.issueDate}
                      </span>
                      <div className="flex items-center gap-2">
                        {cert.duration && (
                          <span className="px-2 py-0.5 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.06]">
                            {cert.duration}
                          </span>
                        )}
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 hover:bg-sky-500/20 transition-colors"
                          >
                            <span>Credly</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}

              {/* AWS Foundation Callout */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="p-5 rounded-2xl bg-zinc-950/50 border border-white/[0.07] text-xs text-zinc-300 space-y-1.5"
              >
                <span className="font-semibold text-white block">
                  Cloud Infrastructure Competency:
                </span>
                <p className="text-zinc-400 leading-relaxed">
                  Comprehensive training in AWS Shared Responsibility Model, IAM policies, VPC network security, and core computing services (EC2, S3, RDS).
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
