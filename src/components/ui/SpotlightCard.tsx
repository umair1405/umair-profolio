"use client";

import React, { useRef, useState, useCallback } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(56, 189, 248, 0.14)",
  tilt = true,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState<number>(0);

  // Smooth tilt springs
  const mouseX = useSpring(0, { stiffness: 260, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 260, damping: 25 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      setPosition({ x, y });

      if (tilt) {
        const normX = x / rect.width - 0.5;
        const normY = y / rect.height - 0.5;
        mouseX.set(normX);
        mouseY.set(normY);
      }
    },
    [tilt, mouseX, mouseY]
  );

  const handleMouseEnter = useCallback(() => {
    setOpacity(1);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setOpacity(0);
    if (tilt) {
      mouseX.set(0);
      mouseY.set(0);
    }
  }, [tilt, mouseX, mouseY]);

  return (
    <motion.div
      style={tilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-zinc-950/80 dark:bg-zinc-950/90 border border-zinc-200 dark:border-white/[0.08] transition-shadow duration-300 hover:shadow-xl hover:shadow-sky-500/5",
        className
      )}
      {...(props as Record<string, unknown>)}
    >
      {/* Radial spotlight effect */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(650px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
