"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { upsertDailyLog } from "@/app/(app)/actions";
import type { DailyLogModel as DailyLog } from "@/app/generated/prisma/models";

export function DailyLogForm({ current }: { current: DailyLog | null }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [sleepHours, setSleepHours] = useState(current?.sleepHours?.toString() ?? "");
  const [sleepQuality, setSleepQuality] = useState(current?.sleepQuality?.toString() ?? "");
  const [exerciseType, setExerciseType] = useState(current?.exerciseType ?? "");
  const [exerciseMinutes, setExerciseMinutes] = useState(current?.exerciseMinutes?.toString() ?? "");
  const [mealsLoggedCount, setMealsLoggedCount] = useState(current?.mealsLoggedCount?.toString() ?? "");
  const [nutritionNotes, setNutritionNotes] = useState(current?.nutritionNotes ?? "");
  const [mood, setMood] = useState(current?.mood?.toString() ?? "");
  const [notes, setNotes] = useState(current?.notes ?? "");
  const [workHours, setWorkHours] = useState(current?.workHours?.toString() ?? "");
  const [personalHours, setPersonalHours] = useState(current?.personalHours?.toString() ?? "");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setSaved(false);

    await upsertDailyLog({
      sleepHours: sleepHours ? Number(sleepHours) : undefined,
      sleepQuality: sleepQuality ? Number(sleepQuality) : undefined,
      exerciseType: exerciseType || undefined,
      exerciseMinutes: exerciseMinutes ? Number(exerciseMinutes) : undefined,
      mealsLoggedCount: mealsLoggedCount ? Number(mealsLoggedCount) : undefined,
      nutritionNotes: nutritionNotes || undefined,
      mood: mood ? Number(mood) : undefined,
      notes: notes || undefined,
      workHours: workHours ? Number(workHours) : undefined,
      personalHours: personalHours ? Number(personalHours) : undefined,
    });

    setSaving(false);
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="sleepHours">Horas de sono</Label>
          <Input
            id="sleepHours"
            type="number"
            step="0.5"
            value={sleepHours}
            onChange={(e) => setSleepHours(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="sleepQuality">Qualidade do sono (1-5)</Label>
          <Input
            id="sleepQuality"
            type="number"
            min="1"
            max="5"
            value={sleepQuality}
            onChange={(e) => setSleepQuality(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="exerciseType">Tipo de exercício</Label>
          <Input id="exerciseType" value={exerciseType} onChange={(e) => setExerciseType(e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="exerciseMinutes">Minutos de exercício</Label>
          <Input
            id="exerciseMinutes"
            type="number"
            value={exerciseMinutes}
            onChange={(e) => setExerciseMinutes(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="mealsLoggedCount">Refeições feitas</Label>
          <Input
            id="mealsLoggedCount"
            type="number"
            value={mealsLoggedCount}
            onChange={(e) => setMealsLoggedCount(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="mood">Humor (1-5)</Label>
          <Input id="mood" type="number" min="1" max="5" value={mood} onChange={(e) => setMood(e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="workHours">Horas de trabalho</Label>
          <Input
            id="workHours"
            type="number"
            step="0.5"
            value={workHours}
            onChange={(e) => setWorkHours(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="personalHours">Horas de vida pessoal</Label>
          <Input
            id="personalHours"
            type="number"
            step="0.5"
            value={personalHours}
            onChange={(e) => setPersonalHours(e.target.value)}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="nutritionNotes">Observações de alimentação</Label>
        <Input id="nutritionNotes" value={nutritionNotes} onChange={(e) => setNutritionNotes(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="notes">Notas gerais do dia</Label>
        <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Salvar"}
        </Button>
        {saved && <span className="text-sm text-muted-foreground">Salvo!</span>}
      </div>
    </form>
  );
}
