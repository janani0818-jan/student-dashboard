// components/dashboard/Sidebar.tsx
"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  ChevronLeft,
  Flame,
  GraduationCap,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  activeNav: string;
  onNavChange: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const sidebarVariants = {
  expanded: { width: 240 },
  collapsed: { width: 68 },
};

export function Sidebar({ activeNav, onNavChange, collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <motion.aside
      variants={sidebarVariants}
      animate={collapsed ? "collapsed" : "expanded"}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className="hidden md:flex flex-col shrink-0 h-full border-r border-border-subtle bg-bg-elevated/40 backdrop-blur-xl relative z-20 overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border-subtle">
        <motion.div
          whileHover={{ scale: 1.08, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{
            background: "linear-gradient(135deg, #7c5cfc 0%, #4f8eff 100%)",
          }}
        >
          <GraduationCap className="w-5 h-5 text-white" />
        </motion.div>

        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ delay: 0.1 }}
          >
            <span
              className="font-display font-bold text-lg text-text-primary tracking-tight"
            >
              Lumina
            </span>
          </motion.div>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => onNavChange(item.id)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className={`relative flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "text-text-primary"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {/* Active highlight */}
              {isActive && (
                <motion.div
                  layoutId="sidebar-highlight"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(124,92,252,0.18) 0%, rgba(79,142,255,0.10) 100%)",
                    border: "1px solid rgba(124,92,252,0.25)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                />
              )}

              <Icon
                className={`w-[18px] h-[18px] shrink-0 relative z-10 transition-colors ${
                  isActive ? "text-accent-violet" : ""
                }`}
              />

              {!collapsed && (
                <motion.span
                  className="relative z-10 whitespace-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.05 }}
                >
                  {item.label}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* User profile */}
      {!collapsed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-3 py-4 border-t border-border-subtle"
        >
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-bg-overlay/50 transition-colors cursor-pointer">
            <div
              className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold text-white"
              style={{
                background: "linear-gradient(135deg, #7c5cfc, #4f8eff)",
              }}
            >
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">Alex Chen</p>
              <div className="flex items-center gap-1">
                <Flame className="w-3 h-3 text-orange-400" />
                <p className="text-xs text-text-secondary">14-day streak</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Collapse toggle */}
      <motion.button
        onClick={onToggleCollapse}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-bg-overlay border border-border-default flex items-center justify-center z-30"
      >
        <motion.div
          animate={{ rotate: collapsed ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <ChevronLeft className="w-3.5 h-3.5 text-text-secondary" />
        </motion.div>
      </motion.button>
    </motion.aside>
  );
}
