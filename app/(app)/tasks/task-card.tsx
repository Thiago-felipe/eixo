"use client";

import { useTransition } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";
import { updateTaskStatus, deleteTask } from "./actions";
import { AREA_COLOR_VARS } from "@/lib/areas";
import { AreaBadge } from "@/components/area-badge";
import type { Area, TaskStatus } from "@/app/generated/prisma/enums";

const STATUS_LABELS: Record<TaskStatus, string> = {
  BACKLOG: "Backlog",
  TODO: "A fazer",
  IN_PROGRESS: "Em andamento",
  DONE: "Feito",
};

export function TaskCard({
  id,
  title,
  description,
  area,
  status,
}: {
  id: string;
  title: string;
  description: string | null;
  area: Area;
  status: TaskStatus;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <Card style={{ borderLeft: `3px solid ${AREA_COLOR_VARS[area]}` }}>
      <CardContent className="flex flex-col gap-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium">{title}</p>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Remover task"
            onClick={() => startTransition(() => deleteTask(id))}
          >
            <X className="size-3.5" />
          </Button>
        </div>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
        <div className="flex items-center justify-between gap-2">
          <AreaBadge area={area} />
          <Select
            value={status}
            onValueChange={(value) =>
              startTransition(() => updateTaskStatus(id, value as TaskStatus))
            }
            disabled={isPending}
          >
            <SelectTrigger className="h-7 text-xs">
              <SelectValue>{(value: TaskStatus) => STATUS_LABELS[value]}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
