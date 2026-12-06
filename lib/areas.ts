import { Moon, Dumbbell, Utensils, Briefcase, Rocket, Users, BookOpen, type LucideIcon } from "lucide-react";
import { Area } from "@/app/generated/prisma/enums";

export const AREA_LABELS: Record<Area, string> = {
  HEALTH_SLEEP: "Saúde / Sono",
  EXERCISE: "Exercício",
  NUTRITION: "Alimentação",
  WORK: "Trabalho",
  CAREER: "Carreira / Portfólio / Emprego",
  SOCIAL: "Vida social",
  STUDY: "Estudos",
};

// CSS custom property per area — validated for CVD-safe adjacency (dataviz skill).
export const AREA_COLOR_VARS: Record<Area, string> = {
  HEALTH_SLEEP: "var(--area-health-sleep)",
  EXERCISE: "var(--area-exercise)",
  NUTRITION: "var(--area-nutrition)",
  WORK: "var(--area-work)",
  CAREER: "var(--area-career)",
  SOCIAL: "var(--area-social)",
  STUDY: "var(--area-study)",
};

export const AREA_ICONS: Record<Area, LucideIcon> = {
  HEALTH_SLEEP: Moon,
  EXERCISE: Dumbbell,
  NUTRITION: Utensils,
  WORK: Briefcase,
  CAREER: Rocket,
  SOCIAL: Users,
  STUDY: BookOpen,
};

export const AREA_OPTIONS = Object.values(Area).map((value) => ({
  value,
  label: AREA_LABELS[value],
}));
