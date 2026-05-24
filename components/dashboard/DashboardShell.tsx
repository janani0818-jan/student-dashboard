// components/dashboard/DashboardShell.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { BentoGrid } from "./BentoGrid";
import { BottomNav } from "./BottomNav";
import type { Course, ActivityDay, DashboardStats } from "@/types";

interface DashboardShellProps {
  courses: Course[];
  activityData: ActivityDay[];
  stats: DashboardStats;
}

export function DashboardShell({ courses, activityData, stats }: DashboardShellProps) {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-bg-base overflow-hidden">
      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-48 -left-48 w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, #7c5cfc 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-48 -right-48 w-[500px] h-[500px] rounded-full opacity-[0.05]"
          style={{
            background: "radial-gradient(circle, #4f8eff 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Desktop Sidebar */}
      <Sidebar
        activeNav={activeNav}
        onNavChange={setActiveNav}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />

      {/* Main content */}
      <motion.main
        layout
        className="flex-1 overflow-y-auto relative z-10"
        style={{ minWidth: 0 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 md:p-6 xl:p-8 pb-24 md:pb-8"
          >
            <BentoGrid
              courses={courses}
              activityData={activityData}
              stats={stats}
            />
          </motion.div>
        </AnimatePresence>
      </motion.main>

      {/* Mobile bottom nav */}
      <BottomNav activeNav={activeNav} onNavChange={setActiveNav} />
    </div>
  );
}
