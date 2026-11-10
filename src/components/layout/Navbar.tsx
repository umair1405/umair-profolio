"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { personalInfo, navigationItems } from "@/config/portfolio";
import { Menu, X, FileDown, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/common/ThemeToggle";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ["hero", "about", "skills", "experience", "projects", "education", "contact"];
      const scrollPosition = window.scrollY + 240;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating Centered Desktop Island Dock */}
      <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <div
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 px-3 sm:px-4 py-2 rounded-full transition-all duration-300",
            "bg-black/80 backdrop-blur-2xl border border-white/[0.12] shadow-[0_12px_40px_-10px_rgba(0,0,0,0.9)]",
            isScrolled ? "scale-[0.98] border-white/[0.16] shadow-cyan-500/[0.03]" : ""
          )}
        >
          {/* Logo / Monogram */}
          <Link
            href="/#hero"
            className="flex items-center gap-2.5 pl-1.5 pr-2 py-1 group"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-zinc-900 border border-white/[0.15] group-hover:border-white/[0.35] transition-colors">
              <span className="font-mono font-bold text-xs text-white tracking-wider">
                UA
              </span>
              <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            </div>
            <div className="hidden lg:flex flex-col">
              <span className="font-semibold text-xs text-zinc-100 group-hover:text-white transition-colors tracking-tight">
                {personalInfo.name}
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items with Fluid Sliding Indicator */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navigationItems.map((item) => {
              const targetId = item.href.replace("#", "");
              const isActive = activeSection === targetId;
              const isHovered = hoveredSection === targetId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHoveredSection(targetId)}
                  onMouseLeave={() => setHoveredSection(null)}
                  className={cn(
                    "relative px-3 py-1.5 text-xs font-medium rounded-full transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  )}
                >
                  {/* Fluid active / hover indicator pill */}
                  {(isActive || isHovered) && (
                    <motion.span
                      layoutId="nav-pill"
                      className={cn(
                        "absolute inset-0 rounded-full -z-10",
                        isActive
                          ? "bg-white/[0.12] border border-white/[0.15]"
                          : "bg-white/[0.05]"
                      )}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Light/Dark Theme Switcher */}
            <ThemeToggle />

            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-300 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] hover:text-white transition-all duration-200"
            >
              <FileDown className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold text-black bg-white hover:bg-zinc-200 transition-all duration-200 shadow-sm"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden rounded-2xl bg-black/95 backdrop-blur-2xl border border-white/[0.12] p-5 shadow-2xl"
          >
            <div className="flex flex-col space-y-1">
              {navigationItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2">
                <div className="px-1">
                  <ThemeToggle />
                </div>
                <a
                  href={personalInfo.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-medium text-zinc-200 bg-white/[0.06] border border-white/[0.1]"
                >
                  <FileDown className="w-3.5 h-3.5 text-sky-400" />
                  <span>Resume</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold text-black bg-white hover:bg-zinc-200 transition-colors"
                >
                  <span>Connect</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
