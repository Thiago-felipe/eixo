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

export const AREA_OPTIONS = Object.values(Area).map((value) => ({
  value,
  label: AREA_LABELS[value],
}));
