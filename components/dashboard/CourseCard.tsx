// components/dashboard/CourseCard.tsx
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { getIcon } from "@/lib/getIcon";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course;
  index: number;
}

const CARD_GRADIENTS = [
  "radial-gradient(ellipse at 0% 0%, rgba(124,92,252,0.18) 0%, transparent 60%), radial-gradient(ellipse at 100% 100%, rgba(79,142,255,0.10) 0%, transparent 50%), #111120",
  "radial-gradient(ellipse at 100% 0%, rgba(168,85,247,0.18) 0%, transparent 60%), radial-gradient(ellipse at 0% 100%, rgba(34,211,238,0.08) 0%, transparent 50%), #111120",
  "radial-gradient(ellipse at 50% 0%, rgba(79,142,255,0.18) 0%, transparent 60%), radial-gradient(ellipse at 100% 100%, rgba(124,92,252,0.10) 0%, transparent 50%), #111120",
  "radial-gradient(ellipse at 0% 100%, rgba(34,211,238,0.15) 0%, transparent 60%), radial-gradient(ellipse at 100% 0%, rgba(99,102,241,0.12) 0%, transparent 50%), #111120",
];

const ICON_COLORS = [
  { bg: "rgba(124,92,252,0.15)", border: "rgba(124,92,252,0.3)", text: "#a78bfa" },
  { bg: "rgba(168,85,247,0.15)", border: "rgba(168,85,247,0.3)", text: "#c084fc" },
  { bg: "rgba(79,142,255,0.15)", border: "rgba(79,142,255,0.3)", text: "#7eb3ff" },
  { bg: "rgba(34,211,238,0.15)", border: "rgba(34,211,238,0.3)", text: "#67e8f9" },
];

const PROGRESS_COLORS = [
  "linear-gradient(90deg, #7c5cfc, #4f8eff)",
  "linear-gradient(90deg, #a855f7, #7c5cfc)",
  "linear-gradient(90deg, #4f8eff, #22d3ee)",
  "linear-gradient(90deg, #22d3ee, #6366f1)",
];

export function CourseCard({ course, index }: CourseCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = getIcon(course.icon_name);
  const colorIndex = index % 4;

  return (
    <motion.article
      ref={ref}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative rounded-2xl overflow-hidden border border-border-subtle cursor-pointer group"
      style={{ background: CARD_GRADIENTS[colorIndex] }}
    >
      {/* Hover glow border */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100"
        style={{
          boxShadow: "0 0 0 1px rgba(124,92,252,0.3), 0 20px 60px rgba(0,0,0,0.4)",
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Content */}
      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between mb-4">
          {/* Icon */}
          <motion.div
            whileHover={{ rotate: 8, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="w-11 h-11 rounded-xl flex items-center justify-center border"
            style={{
              background: ICON_COLORS[colorIndex].bg,
              borderColor: ICON_COLORS[colorIndex].border,
            }}
          >
            <Icon
              className="w-5 h-5"
              style={{ color: ICON_COLORS[colorIndex].text }}
            />
          </motion.div>

          {/* Progress percentage */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 + index * 0.05 }}
            className="text-2xl font-display font-bold text-text-primary tabular-nums"
          >
            {course.progress}
            <span className="text-sm text-text-secondary font-medium">%</span>
          </motion.span>
        </div>

        <h3 className="font-display font-semibold text-text-primary text-base mb-1 leading-snug">
          {course.title}
        </h3>
        <p className="text-xs text-text-secondary mb-4">
          {course.progress < 30
            ? "Just getting started"
            : course.progress < 60
            ? "Making progress"
            : course.progress < 85
            ? "Almost there!"
            : "Nearly complete!"}
        </p>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="h-1.5 w-full bg-bg-base/80 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full origin-left"
              style={{
                background: PROGRESS_COLORS[colorIndex],
                scaleX: 0,
              }}
              animate={isInView ? { scaleX: course.progress / 100 } : { scaleX: 0 }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 20,
                delay: 0.4 + index * 0.08,
              }}
            />
          </div>
        </div>

        {/* Continue button on hover */}
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          whileHover={{ opacity: 1 }}
          className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <span
            className="text-xs font-semibold px-3 py-1.5 rounded-lg"
            style={{
              background: ICON_COLORS[colorIndex].bg,
              color: ICON_COLORS[colorIndex].text,
              border: `1px solid ${ICON_COLORS[colorIndex].border}`,
            }}
          >
            Continue →
          </span>
        </motion.div>
      </div>
    </motion.article>
  );
}
