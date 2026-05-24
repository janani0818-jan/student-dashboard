// components/dashboard/BentoGrid.tsx
"use client";

import { motion } from "framer-motion";
import { HeroTile } from "./HeroTile";
import { CourseCard } from "./CourseCard";
import { ActivityTile } from "./ActivityTile";
import { StatsTile } from "./StatsTile";
import type { Course, ActivityDay, DashboardStats } from "@/types";

interface BentoGridProps {
  courses: Course[];
  activityData: ActivityDay[];
  stats: DashboardStats;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
};

export function BentoGrid({ courses, activityData, stats }: BentoGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4"
    >
      {/* Hero tile — full width */}
      <motion.div variants={itemVariants}>
        <HeroTile streak={stats.streak} />
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Day Streak", value: `${stats.streak}`, unit: "days", color: "orange" },
          { label: "Courses Done", value: `${stats.coursesCompleted}`, unit: "courses", color: "violet" },
          { label: "Total Hours", value: `${stats.totalHours}`, unit: "hrs", color: "blue" },
          { label: "Weekly Goal", value: `${stats.weeklyGoal}%`, unit: "done", color: "cyan" },
        ].map((stat, i) => (
          <motion.div key={stat.label} variants={itemVariants}>
            <StatsTile {...stat} index={i} />
          </motion.div>
        ))}
      </div>

      {/* Section header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between">
          <h2 className="font-display font-semibold text-text-secondary text-sm tracking-widest uppercase">
            Active Courses
          </h2>
          <button className="text-xs text-accent-violet hover:text-accent-blue transition-colors font-medium">
            View all →
          </button>
        </div>
      </motion.div>

      {/* Course cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-4">
        {courses.length > 0 ? (
          courses.map((course, i) => (
            <motion.div key={course.id} variants={itemVariants}>
              <CourseCard course={course} index={i} />
            </motion.div>
          ))
        ) : (
          /* Fallback demo cards if Supabase not configured */
          DEMO_COURSES.map((course, i) => (
            <motion.div key={course.id} variants={itemVariants}>
              <CourseCard course={course} index={i} />
            </motion.div>
          ))
        )}
      </div>

      {/* Activity tile — full width */}
      <motion.div variants={itemVariants}>
        <ActivityTile data={activityData} />
      </motion.div>
    </motion.div>
  );
}

const DEMO_COURSES: Course[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    progress: 78,
    icon_name: "Rocket",
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Motion Design Systems",
    progress: 45,
    icon_name: "Sparkles",
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Fullstack TypeScript",
    progress: 62,
    icon_name: "Code2",
    created_at: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Next.js Performance",
    progress: 30,
    icon_name: "Zap",
    created_at: new Date().toISOString(),
  },
];
