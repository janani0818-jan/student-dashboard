// components/dashboard/StatsTile.tsx
"use client";

import { motion } from "framer-motion";

interface StatsTileProps {
  label: string;
  value: string;
  unit: string;
  color: string;
  index: number;
}

const COLOR_MAP: Record<string, { bg: string; border: string; glow: string; text: string }> = {
  orange: {
    bg: "rgba(249,115,22,0.1)",
    border: "rgba(249,115,22,0.2)",
    glow: "rgba(249,115,22,0.12)",
    text: "#fb923c",
  },
  violet: {
    bg: "rgba(124,92,252,0.1)",
    border: "rgba(124,92,252,0.2)",
    glow: "rgba(124,92,252,0.12)",
    text: "#a78bfa",
  },
  blue: {
    bg: "rgba(79,142,255,0.1)",
    border: "rgba(79,142,255,0.2)",
    glow: "rgba(79,142,255,0.12)",
    text: "#7eb3ff",
  },
  cyan: {
    bg: "rgba(34,211,238,0.1)",
    border: "rgba(34,211,238,0.2)",
    glow: "rgba(34,211,238,0.12)",
    text: "#67e8f9",
  },
};

export function StatsTile({ label, value, unit, color, index }: StatsTileProps) {
  const colors = COLOR_MAP[color] ?? COLOR_MAP.violet;

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className="relative rounded-2xl border p-4 overflow-hidden cursor-default"
      style={{
        background: `radial-gradient(ellipse at 30% 30%, ${colors.glow} 0%, transparent 70%), #0d0d1a`,
        borderColor: colors.border,
      }}
    >
      <p className="text-xs font-medium text-text-secondary mb-1.5">{label}</p>
      <div className="flex items-baseline gap-1.5">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + index * 0.06, type: "spring", stiffness: 300, damping: 22 }}
          className="font-display text-2xl font-bold text-text-primary tabular-nums"
        >
          {value}
        </motion.span>
        <span className="text-xs text-text-muted font-medium">{unit}</span>
      </div>

      {/* Decorative corner glow */}
      <div
        className="absolute top-0 right-0 w-16 h-16 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${colors.bg} 0%, transparent 70%)`,
          filter: "blur(12px)",
          transform: "translate(30%, -30%)",
        }}
      />
    </motion.div>
  );
}
