"use client";

import { highlightStats } from "@/config/portfolio";
import { Layers, Award, Code2, ShieldCheck } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { motion } from "framer-motion";

export default function HighlightsSection() {
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Layers className="w-5 h-5 text-sky-400" />;
      case 1:
        return <Code2 className="w-5 h-5 text-white" />;
      case 2:
        return <Award className="w-5 h-5 text-amber-400" />;
      case 3:
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      default:
        return <Code2 className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <section className="relative py-14 border-y border-white/[0.08] bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlightStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <SpotlightCard
                className="h-full p-6 bg-zinc-950/70 border border-white/[0.08] hover:border-white/[0.2] transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                    {getIcon(idx)}
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    Fact 0{idx + 1}
                  </span>
                </div>

                <div className="flex items-baseline gap-1">
                  {stat.prefix && (
                    <span className="text-xl font-bold text-zinc-400">{stat.prefix}</span>
                  )}
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono">
                    <AnimatedCounter
                      value={stat.value}
                      decimals={stat.value % 1 !== 0 ? 2 : 0}
                    />
                  </span>
                  {stat.suffix && (
                    <span className="text-xl sm:text-2xl font-bold text-sky-400 font-mono">
                      {stat.suffix}
                    </span>
                  )}
                </div>

                <h4 className="mt-2 text-sm font-semibold text-zinc-200 tracking-tight">
                  {stat.label}
                </h4>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                  {stat.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
