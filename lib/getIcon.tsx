// lib/getIcon.tsx
import {
  Rocket,
  Sparkles,
  Code2,
  Zap,
  BookOpen,
  Layers,
  Globe,
  Terminal,
  Cpu,
  Database,
  Layout,
  Palette,
  Brain,
  FlaskConical,
  Music,
  Camera,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Rocket,
  Sparkles,
  Code2,
  Zap,
  BookOpen,
  Layers,
  Globe,
  Terminal,
  Cpu,
  Database,
  Layout,
  Palette,
  Brain,
  FlaskConical,
  Music,
  Camera,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? BookOpen;
}
