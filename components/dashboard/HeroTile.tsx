// components/dashboard/HeroTile.tsx
"use client";

import { motion } from "framer-motion";
import { Flame, Zap } from "lucide-react";

interface HeroTileProps {
  streak: number;
}

export function HeroTile({ streak }: HeroTileProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <article className="relative rounded-2xl overflow-hidden border border-border-subtle">
      {/* Mesh gradient bg */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 0% 0%, rgba(124,92,252,0.25) 0%, transparent 55%),
            radial-gradient(ellipse at 100% 100%, rgba(79,142,255,0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(168,85,247,0.08) 0%, transparent 70%),
            #0d0d1a
          `,
        }}
      />

      {/* Animated glow orb */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-32 w-64 h-32 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,92,252,0.3) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary text-sm font-medium mb-2 tracking-wide"
          >
            {greeting} ✦
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 24 }}
            className="font-display text-4xl md:text-5xl font-bold text-text-primary tracking-tight leading-[1.1]"
          >
            Welcome back,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 50%, #22d3ee 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Alex
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="text-text-secondary text-sm mt-3 max-w-md"
          >
            You&apos;re making great progress. Keep the momentum going — your goals are closer than ever.
          </motion.p>
        </div>

        {/* Streak badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 20 }}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-4 glass rounded-2xl px-5 py-4 shrink-0 border border-orange-500/20"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Flame className="w-8 h-8 text-orange-400" />
          </motion.div>
          <div>
            <p className="font-display text-3xl font-bold text-text-primary leading-none">
              {streak}
            </p>
            <p className="text-xs text-text-secondary mt-1 font-medium">day streak</p>
          </div>
        </motion.div>
      </div>

      {/* Bottom badge row */}
      <div className="relative z-10 px-6 md:px-8 pb-5 flex items-center gap-3 flex-wrap">
        {["React", "TypeScript", "Next.js", "Motion"].map((tag, i) => (
          <motion.span
            key={tag}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + i * 0.05 }}
            className="flex items-center gap-1 text-xs font-medium text-text-secondary border border-border-subtle rounded-full px-3 py-1 bg-bg-surface/50"
          >
            <Zap className="w-3 h-3 text-accent-violet" />
            {tag}
          </motion.span>
        ))}
      </div>
    </article>
  );
}
