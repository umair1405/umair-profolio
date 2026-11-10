"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { personalInfo, projectsData, navigationItems } from "@/config/portfolio";
import {
  Search,
  FileDown,
  Copy,
  Check,
  FolderGit2,
  X,
  Compass,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons";
import { motion, AnimatePresence } from "framer-motion";

interface CommandItem {
  id: string;
  title: string;
  category: "Navigation" | "Projects" | "Actions" | "Social";
  icon: React.ReactNode;
  action: () => void;
  shortcut?: string;
}

export function CommandMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const router = useRouter();

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
    setSearch("");
    setSelectedIndex(0);
  }, []);

  // Global Keyboard listener: Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleOpen();
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, toggleOpen]);

  const copyEmail = () => {
    if (personalInfo.email) {
      navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => {
        setCopiedEmail(false);
        setIsOpen(false);
      }, 1200);
    }
  };

  const items: CommandItem[] = [
    // Navigation
    ...navigationItems.map((nav) => ({
      id: `nav-${nav.label}`,
      title: `Go to ${nav.label}`,
      category: "Navigation" as const,
      icon: <Compass className="w-4 h-4 text-sky-400" />,
      action: () => {
        window.location.hash = nav.href.replace("#", "");
        setIsOpen(false);
      },
    })),

    // Projects
    ...projectsData.map((project) => ({
      id: `project-${project.slug}`,
      title: project.title,
      category: "Projects" as const,
      icon: <FolderGit2 className="w-4 h-4 text-white" />,
      action: () => {
        router.push(`/projects/${project.slug}`);
        setIsOpen(false);
      },
    })),

    // Actions
    {
      id: "action-copy-email",
      title: copiedEmail ? "Email Copied!" : "Copy Email Address",
      category: "Actions" as const,
      icon: copiedEmail ? (
        <Check className="w-4 h-4 text-emerald-400" />
      ) : (
        <Copy className="w-4 h-4 text-sky-400" />
      ),
      action: copyEmail,
      shortcut: "C",
    },
    {
      id: "action-resume",
      title: "Download Resume PDF",
      category: "Actions" as const,
      icon: <FileDown className="w-4 h-4 text-sky-400" />,
      action: () => {
        window.open(personalInfo.resumePath, "_blank");
        setIsOpen(false);
      },
      shortcut: "R",
    },

    // Social Links
    {
      id: "social-github",
      title: "View GitHub Profile",
      category: "Social" as const,
      icon: <GithubIcon className="w-4 h-4 text-zinc-300" />,
      action: () => {
        window.open(personalInfo.github, "_blank");
        setIsOpen(false);
      },
    },
    {
      id: "social-linkedin",
      title: "View LinkedIn Profile",
      category: "Social" as const,
      icon: <LinkedinIcon className="w-4 h-4 text-sky-400" />,
      action: () => {
        window.open(personalInfo.linkedin, "_blank");
        setIsOpen(false);
      },
    },
  ];

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase().trim())
  );

  // Keyboard navigation inside list
  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
      e.preventDefault();
      filteredItems[selectedIndex].action();
    }
  };

  return (
    <>
      {/* Floating Shortcut Pill on Desktop Corner */}
      <button
        onClick={toggleOpen}
        className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-3.5 py-2 rounded-full bg-black/80 hover:bg-zinc-900 border border-white/[0.12] hover:border-white/[0.25] text-zinc-300 hover:text-white transition-all shadow-xl backdrop-blur-md cursor-pointer group"
        aria-label="Open Command Menu"
      >
        <Search className="w-3.5 h-3.5 text-sky-400 group-hover:scale-110 transition-transform" />
        <span className="text-xs font-mono">Quick Search</span>
        <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.08] text-zinc-400 border border-white/[0.1]">
          ⌘K
        </kbd>
      </button>

      {/* Modal Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="relative w-full max-w-xl rounded-2xl bg-zinc-950 border border-white/[0.16] shadow-2xl overflow-hidden z-10"
            >
              {/* Search Bar Input */}
              <div className="flex items-center px-4 py-3.5 border-b border-white/[0.08]">
                <Search className="w-4 h-4 text-zinc-500 mr-3 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleListKeyDown}
                  placeholder="Type a command or jump to project..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-md text-zinc-500 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Items List */}
              <div className="max-h-80 overflow-y-auto p-2 divide-y divide-white/[0.03]">
                {filteredItems.length === 0 ? (
                  <div className="py-10 text-center text-xs text-zinc-500 font-mono">
                    No matching commands found.
                  </div>
                ) : (
                  filteredItems.map((item, idx) => {
                    const isSelected = selectedIndex === idx;

                    return (
                      <button
                        key={item.id}
                        onClick={item.action}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-white/[0.08] text-white"
                            : "text-zinc-300 hover:bg-white/[0.04]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="shrink-0">{item.icon}</span>
                          <span className="font-medium">{item.title}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-zinc-500 uppercase">
                            {item.category}
                          </span>
                          {item.shortcut && (
                            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.06] text-zinc-400 border border-white/[0.08]">
                              {item.shortcut}
                            </kbd>
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Dialog Footer */}
              <div className="px-4 py-2.5 bg-black/60 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <div className="flex items-center gap-3">
                  <span>
                    <kbd className="px-1 py-0.5 rounded bg-white/[0.06] text-zinc-400">↑↓</kbd> navigate
                  </span>
                  <span>
                    <kbd className="px-1 py-0.5 rounded bg-white/[0.06] text-zinc-400">↵</kbd> select
                  </span>
                  <span>
                    <kbd className="px-1 py-0.5 rounded bg-white/[0.06] text-zinc-400">esc</kbd> close
                  </span>
                </div>
                <span>Mohd Umair Anwar Ansari</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
