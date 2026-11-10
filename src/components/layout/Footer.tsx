"use client";

import { useState, useEffect } from "react";
import { personalInfo, navigationItems } from "@/config/portfolio";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#05070c] pt-16 pb-12 overflow-hidden">
      {/* Ambient background glow */}
      <div className="ambient-glow top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-blue-500/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Identity & Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600/30 via-indigo-600/20 to-purple-600/30 border border-blue-500/40 text-blue-400 font-bold text-sm">
                UA
              </div>
              <div>
                <h3 className="text-base font-semibold text-white tracking-tight">
                  {personalInfo.fullName}
                </h3>
                <p className="text-xs font-mono text-blue-400">{personalInfo.title}</p>
              </div>
            </div>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Engineering reliable full-stack applications, SaaS architectures, and cloud-ready APIs with modern developer rigor.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>
                {personalInfo.location.city}, {personalInfo.location.state}, {personalInfo.location.country}
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navigationItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-zinc-400 hover:text-blue-400 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social & Contact links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Connect
            </h4>
            <div className="flex flex-col space-y-2">
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-white transition-colors group"
                >
                  <GithubIcon className="w-4 h-4 text-zinc-400 group-hover:text-blue-400 transition-colors" />
                  <span>GitHub Profile</span>
                </a>
              )}
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-white transition-colors group"
                >
                  <LinkedinIcon className="w-4 h-4 text-zinc-400 group-hover:text-blue-400 transition-colors" />
                  <span>LinkedIn Profile</span>
                </a>
              )}
              {personalInfo.email && (
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-white transition-colors group"
                >
                  <Mail className="w-4 h-4 text-zinc-400 group-hover:text-blue-400 transition-colors" />
                  <span className="truncate">{personalInfo.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {currentYear} {personalInfo.fullName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-zinc-500">Built with Next.js, TypeScript & Tailwind CSS</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/[0.08] text-zinc-300 hover:text-white hover:border-blue-500/50 transition-all cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
