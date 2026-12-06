import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TaskCard } from "./task-card";
import { AddTaskForm } from "./add-task-form";
import { AREA_OPTIONS, AREA_COLOR_VARS, AREA_ICONS } from "@/lib/areas";
import type { Area, TaskStatus } from "@/app/generated/prisma/enums";

function AreaFilterChip({
  href,
  label,
  color,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  color?: string;
  icon?: (typeof AREA_ICONS)[Area];
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
      style={
        active
          ? { backgroundColor: color ?? "var(--primary)", color: "var(--primary-foreground)" }
          : {
              backgroundColor: color
                ? `color-mix(in oklch, ${color} 14%, transparent)`
                : "var(--secondary)",
              color: color ?? "var(--secondary-foreground)",
            }
      }
    >
      {Icon && <Icon className="size-3.5" />}
      {label}
    </Link>
  );
}

const COLUMNS: { status: TaskStatus; label: string }[] = [
  { status: "BACKLOG", label: "Backlog" },
  { status: "TODO", label: "A fazer" },
  { status: "IN_PROGRESS", label: "Em andamento" },
  { status: "DONE", label: "Feito" },
];

export default async function TasksPage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string }>;
}) {
  const { area: areaParam } = await searchParams;
  const area = AREA_OPTIONS.some((option) => option.value === areaParam)
    ? (areaParam as Area)
    : undefined;

  const tasks = await prisma.task.findMany({
    where: area ? { area } : undefined,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">Tasks</h1>

      <div className="flex flex-wrap gap-2">
        <AreaFilterChip href="/tasks" label="Todas" active={!area} />
        {AREA_OPTIONS.map((option) => (
          <AreaFilterChip
            key={option.value}
            href={`/tasks?area=${option.value}`}
            label={option.label}
            color={AREA_COLOR_VARS[option.value]}
            icon={AREA_ICONS[option.value]}
            active={area === option.value}
          />
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Nova task</CardTitle>
        </CardHeader>
        <CardContent>
          <AddTaskForm />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {COLUMNS.map((column) => (
          <div key={column.status} className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold text-muted-foreground">{column.label}</h2>
            <div className="flex flex-col gap-2">
              {tasks
                .filter((task) => task.status === column.status)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    id={task.id}
                    title={task.title}
                    description={task.description}
                    area={task.area}
                    status={task.status}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
