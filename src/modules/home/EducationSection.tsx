"use client";

import { educationData, certificationsData } from "@/config/portfolio";
import { GraduationCap, Award, ShieldCheck, Calendar, MapPin } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 bg-[#06080e] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>FOUNDATIONS & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education & AWS Certifications
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Rigorous computer science curriculum, sustained academic performance, and specialized cloud foundation coursework.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 pb-2">
              <GraduationCap className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-bold text-white tracking-tight">
                Academic Background
              </h3>
            </div>

            <div className="space-y-5">
              {educationData.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-zinc-950/60 border border-white/[0.08] hover:border-blue-500/30 transition-all duration-300 shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                    <div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {edu.period}
                      </span>
                      <h4 className="text-lg font-bold text-white mt-1.5 tracking-tight">
                        {edu.degree}
                      </h4>
                      <p className="text-sm font-medium text-indigo-400">
                        {edu.field}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <span className="text-2xl font-mono font-bold text-emerald-400">
                        {edu.score}
                      </span>
                      <span className="text-xs font-mono text-zinc-400 block">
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
                    <div className="flex items-center gap-1 text-zinc-500">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 pb-2">
              <Award className="w-5 h-5 text-indigo-400" />
              <h3 className="text-lg font-bold text-white tracking-tight">
                Verified Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {certificationsData.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-zinc-950/60 border border-white/[0.08] hover:border-indigo-500/30 transition-all duration-300 shadow-lg space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white leading-snug">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-zinc-400 mt-0.5">{cert.issuer}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      {cert.issueDate}
                    </span>
                    {cert.duration && (
                      <span className="px-2 py-0.5 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.06]">
                        {cert.duration} Curriculum
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* AWS Foundation Callout */}
              <div className="p-4 rounded-xl bg-blue-500/[0.04] border border-blue-500/20 text-xs text-zinc-300 space-y-1.5">
                <span className="font-semibold text-blue-300 block">
                  Cloud Infrastructure Competency:
                </span>
                <p className="text-zinc-400 leading-relaxed">
                  Comprehensive training in AWS Shared Responsibility Model, IAM policies, VPC network security, and core computing services (EC2, S3, RDS).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
