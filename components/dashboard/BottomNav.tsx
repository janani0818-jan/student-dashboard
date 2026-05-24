// components/dashboard/BottomNav.tsx
"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, BookOpen, BarChart3, Settings } from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Home", icon: LayoutDashboard },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "analytics", label: "Stats", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

interface BottomNavProps {
  activeNav: string;
  onNavChange: (id: string) => void;
}

export function BottomNav({ activeNav, onNavChange }: BottomNavProps) {
  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.4 }}
      className="fixed bottom-0 left-0 right-0 md:hidden z-50 glass-strong border-t border-border-subtle"
    >
      <div className="flex items-center justify-around px-2 py-2 pb-safe">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => onNavChange(item.id)}
              whileTap={{ scale: 0.88 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="relative flex flex-col items-center gap-1 px-4 py-2 rounded-xl"
            >
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-highlight"
                  className="absolute inset-0 rounded-xl bg-accent-violet/15"
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                />
              )}
              <Icon
                className={`w-5 h-5 relative z-10 transition-colors ${
                  isActive ? "text-accent-violet" : "text-text-muted"
                }`}
              />
              <span
                className={`text-[10px] font-medium relative z-10 transition-colors ${
                  isActive ? "text-accent-violet" : "text-text-muted"
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
