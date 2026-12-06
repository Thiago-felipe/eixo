"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AREA_OPTIONS, AREA_LABELS } from "@/lib/areas";
import { AreaDot } from "@/components/area-badge";
import { createTask } from "./actions";
import type { Area } from "@/app/generated/prisma/enums";

export function AddTaskForm() {
  const [title, setTitle] = useState("");
  const [area, setArea] = useState<Area>("CAREER");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    await createTask({ title: title.trim(), area });
    setTitle("");
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        placeholder="Nova task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1"
      />
      <Select value={area} onValueChange={(value) => setArea(value as Area)}>
        <SelectTrigger className="w-40">
          <SelectValue>
            {(value: Area) => (
              <span className="flex items-center gap-1.5">
                <AreaDot area={value} />
                {AREA_LABELS[value]}
              </span>
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {AREA_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              <AreaDot area={option.value} />
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button type="submit" disabled={saving || !title.trim()}>
        Adicionar
      </Button>
    </form>
  );
}
