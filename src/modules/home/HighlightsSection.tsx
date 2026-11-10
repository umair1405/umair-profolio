"use client";

import { highlightStats } from "@/config/portfolio";
import { Layers, Award, Code2, ShieldCheck } from "lucide-react";

export default function HighlightsSection() {
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Layers className="w-5 h-5 text-blue-400" />;
      case 1:
        return <Code2 className="w-5 h-5 text-indigo-400" />;
      case 2:
        return <Award className="w-5 h-5 text-purple-400" />;
      case 3:
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      default:
        return <Code2 className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section className="relative py-12 border-y border-white/[0.08] bg-[#070a12]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlightStats.map((stat, idx) => (
            <div
              key={stat.label}
              className="relative p-6 rounded-2xl bg-zinc-950/40 border border-white/[0.06] hover:border-blue-500/30 transition-all duration-300 group hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] group-hover:bg-blue-500/10 group-hover:border-blue-500/20 transition-colors">
                  {getIcon(idx)}
                </div>
                <span className="text-[11px] font-mono text-zinc-500">Fact #{idx + 1}</span>
              </div>

              <div className="flex items-baseline gap-1">
                {stat.prefix && (
                  <span className="text-xl font-bold text-zinc-300">{stat.prefix}</span>
                )}
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="text-xl sm:text-2xl font-bold text-blue-400">
                    {stat.suffix}
                  </span>
                )}
              </div>

              <h4 className="mt-2 text-sm font-semibold text-zinc-200">{stat.label}</h4>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
