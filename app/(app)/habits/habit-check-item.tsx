"use client";

import { useState, useTransition } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { setHabitEntry, deactivateHabit } from "./actions";

export function HabitCheckItem({
  habitId,
  name,
  streak,
  completedToday,
}: {
  habitId: string;
  name: string;
  streak: number;
  completedToday: boolean;
}) {
  const [checked, setChecked] = useState(completedToday);
  const [isPending, startTransition] = useTransition();

  function handleToggle(value: boolean) {
    setChecked(value);
    startTransition(async () => {
      await setHabitEntry(habitId, value);
    });
  }

  return (
    <div className="flex items-center gap-3 rounded-md border p-3">
      <Checkbox
        checked={checked}
        onCheckedChange={(value) => handleToggle(value)}
        disabled={isPending}
      />
      <span className={`flex-1 text-sm ${checked ? "text-muted-foreground line-through" : ""}`}>{name}</span>
      {streak > 0 && <Badge variant="secondary">🔥 {streak}</Badge>}
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Remover hábito"
        onClick={() => startTransition(() => deactivateHabit(habitId))}
      >
        <X className="size-4" />
      </Button>
    </div>
  );
}
