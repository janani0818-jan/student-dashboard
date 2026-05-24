// components/dashboard/ActivityTile.tsx
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { ActivityDay } from "@/types";

interface ActivityTileProps {
  data: ActivityDay[];
}

const LEVEL_COLORS = [
  "rgba(255,255,255,0.04)",   // 0 — empty
  "rgba(124,92,252,0.25)",    // 1 — light
  "rgba(124,92,252,0.45)",    // 2 — medium
  "rgba(124,92,252,0.70)",    // 3 — high
  "rgba(124,92,252,0.95)",    // 4 — max
];

export function ActivityTile({ data }: ActivityTileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  const weeks = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const total = data.reduce((sum, d) => sum + d.count, 0);
  const activeDays = data.filter((d) => d.count > 0).length;

  return (
    <article
      ref={ref}
      className="relative rounded-2xl overflow-hidden border border-border-subtle"
      style={{
        background: `
          radial-gradient(ellipse at 100% 0%, rgba(124,92,252,0.12) 0%, transparent 50%),
          radial-gradient(ellipse at 0% 100%, rgba(79,142,255,0.08) 0%, transparent 50%),
          #0d0d1a
        `,
      }}
    >
      <div className="p-5 md:p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display font-semibold text-text-primary text-sm">
              Learning Activity
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              {total} sessions across {activeDays} active days
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((l) => (
              <div
                key={l}
                className="w-3 h-3 rounded-sm"
                style={{ background: LEVEL_COLORS[l], border: "1px solid rgba(255,255,255,0.05)" }}
              />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* Grid */}
        <div className="overflow-x-auto pb-1">
          <div className="flex gap-1 min-w-max">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1">
                {week.map((day, di) => (
                  <motion.div
                    key={day.date}
                    title={`${day.date}: ${day.count} sessions`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 20,
                      delay: (wi * 7 + di) * 0.004,
                    }}
                    whileHover={{ scale: 1.4 }}
                    className="w-3 h-3 rounded-sm cursor-pointer"
                    style={{
                      background: LEVEL_COLORS[day.level],
                      border: "1px solid rgba(255,255,255,0.04)",
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Month labels */}
        <div className="flex gap-1 mt-2 overflow-x-hidden">
          {["Nov", "Dec", "Jan", "Feb", "Mar"].map((month) => (
            <span
              key={month}
              className="text-[10px] text-text-muted"
              style={{ width: `${(weeks.length / 5) * (12 + 4)}px` }}
            >
              {month}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
