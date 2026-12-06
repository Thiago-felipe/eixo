import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TaskCard } from "./task-card";
import { AddTaskForm } from "./add-task-form";
import { AREA_OPTIONS } from "@/lib/areas";
import type { Area, TaskStatus } from "@/app/generated/prisma/enums";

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
        <Link href="/tasks">
          <Badge variant={!area ? "default" : "secondary"}>Todas</Badge>
        </Link>
        {AREA_OPTIONS.map((option) => (
          <Link key={option.value} href={`/tasks?area=${option.value}`}>
            <Badge variant={area === option.value ? "default" : "secondary"}>{option.label}</Badge>
          </Link>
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
