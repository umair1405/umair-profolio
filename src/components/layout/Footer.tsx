"use client";

import { personalInfo, navigationItems } from "@/config/portfolio";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons";

export default function Footer() {
  const currentYear = 2026;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-transparent pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Identity & Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-900 border border-white/[0.15] text-white font-mono font-bold text-xs">
                UA
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {personalInfo.fullName}
                </h3>
                <p className="text-xs font-mono text-zinc-400">{personalInfo.title}</p>
              </div>
            </div>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Engineering reliable full-stack applications, SaaS architectures, and cloud-ready APIs with modern developer rigor.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              <span>
                {personalInfo.location.city}, {personalInfo.location.country}
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navigationItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social & Contact links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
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
                  <GithubIcon className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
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
                  <LinkedinIcon className="w-4 h-4 text-zinc-500 group-hover:text-sky-400 transition-colors" />
                  <span>LinkedIn Profile</span>
                </a>
              )}
              {personalInfo.email && (
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-white transition-colors group"
                >
                  <Mail className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                  <span className="truncate">{personalInfo.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <p>© {currentYear} {personalInfo.fullName}.</p>
          <div className="flex items-center gap-4">
            <span className="text-zinc-600 hidden sm:inline">Next.js 16 • TypeScript • Tailwind</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 border border-white/[0.08] text-zinc-300 hover:text-white hover:border-white/[0.2] transition-all cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-sky-400" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
