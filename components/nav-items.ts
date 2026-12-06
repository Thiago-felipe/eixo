import { Home, NotebookPen, CalendarCheck, ListChecks, KanbanSquare } from "lucide-react";

export const NAV_ITEMS = [
  { href: "/", label: "Hoje", icon: Home },
  { href: "/log", label: "Diário", icon: NotebookPen },
  { href: "/habits", label: "Hábitos", icon: ListChecks },
  { href: "/tasks", label: "Tasks", icon: KanbanSquare },
  { href: "/review", label: "Revisão", icon: CalendarCheck },
];
