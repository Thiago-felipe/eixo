"use client";

import { useState } from "react";
import { Moon, Dumbbell, Utensils, Briefcase, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { upsertDailyLog } from "@/app/(app)/actions";

type Kind = "sleep" | "exercise" | "nutrition" | "work";

const KIND_META: Record<Kind, { label: string; icon: LucideIcon; color: string }> = {
  sleep: { label: "Sono", icon: Moon, color: "var(--area-health-sleep)" },
  exercise: { label: "Exercício", icon: Dumbbell, color: "var(--area-exercise)" },
  nutrition: { label: "Alimentação", icon: Utensils, color: "var(--area-nutrition)" },
  work: { label: "Trabalho", icon: Briefcase, color: "var(--area-work)" },
};

interface QuickLogDialogProps {
  kind: Kind;
  current?: {
    sleepHours?: number | null;
    sleepQuality?: number | null;
    exerciseType?: string | null;
    exerciseMinutes?: number | null;
    mealsLoggedCount?: number | null;
    nutritionNotes?: string | null;
    workHours?: number | null;
    personalHours?: number | null;
  };
}

const TITLES: Record<Kind, string> = {
  sleep: "Sono de hoje",
  exercise: "Exercício de hoje",
  nutrition: "Alimentação de hoje",
  work: "Trabalho x vida pessoal",
};

export function QuickLogDialog({ kind, current }: QuickLogDialogProps) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const { label, icon: Icon, color } = KIND_META[kind];

  const [sleepHours, setSleepHours] = useState(current?.sleepHours?.toString() ?? "");
  const [sleepQuality, setSleepQuality] = useState(current?.sleepQuality?.toString() ?? "");
  const [exerciseType, setExerciseType] = useState(current?.exerciseType ?? "");
  const [exerciseMinutes, setExerciseMinutes] = useState(current?.exerciseMinutes?.toString() ?? "");
  const [mealsLoggedCount, setMealsLoggedCount] = useState(current?.mealsLoggedCount?.toString() ?? "");
  const [nutritionNotes, setNutritionNotes] = useState(current?.nutritionNotes ?? "");
  const [workHours, setWorkHours] = useState(current?.workHours?.toString() ?? "");
  const [personalHours, setPersonalHours] = useState(current?.personalHours?.toString() ?? "");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);

    if (kind === "sleep") {
      await upsertDailyLog({
        sleepHours: sleepHours ? Number(sleepHours) : undefined,
        sleepQuality: sleepQuality ? Number(sleepQuality) : undefined,
      });
    } else if (kind === "exercise") {
      await upsertDailyLog({
        exerciseType: exerciseType || undefined,
        exerciseMinutes: exerciseMinutes ? Number(exerciseMinutes) : undefined,
      });
    } else if (kind === "nutrition") {
      await upsertDailyLog({
        mealsLoggedCount: mealsLoggedCount ? Number(mealsLoggedCount) : undefined,
        nutritionNotes: nutritionNotes || undefined,
      });
    } else {
      await upsertDailyLog({
        workHours: workHours ? Number(workHours) : undefined,
        personalHours: personalHours ? Number(personalHours) : undefined,
      });
    }

    setSaving(false);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button variant="outline" className="h-auto flex-1 flex-col gap-2 py-4" />}
      >
        <span
          className="flex size-9 items-center justify-center rounded-full"
          style={{ backgroundColor: `color-mix(in oklch, ${color} 18%, transparent)`, color }}
        >
          <Icon className="size-4.5" />
        </span>
        <span className="text-xs font-medium">{label}</span>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Icon className="size-4" style={{ color }} />
            {TITLES[kind]}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {kind === "sleep" && (
            <>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sleepHours">Horas dormidas</Label>
                <Input
                  id="sleepHours"
                  type="number"
                  step="0.5"
                  min="0"
                  max="24"
                  value={sleepHours}
                  onChange={(e) => setSleepHours(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sleepQuality">Qualidade (1-5)</Label>
                <Input
                  id="sleepQuality"
                  type="number"
                  min="1"
                  max="5"
                  value={sleepQuality}
                  onChange={(e) => setSleepQuality(e.target.value)}
                />
              </div>
            </>
          )}
          {kind === "exercise" && (
            <>
              <div className="flex flex-col gap-2">
                <Label htmlFor="exerciseType">Tipo</Label>
                <Input
                  id="exerciseType"
                  placeholder="corrida, musculação..."
                  value={exerciseType}
                  onChange={(e) => setExerciseType(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="exerciseMinutes">Duração (minutos)</Label>
                <Input
                  id="exerciseMinutes"
                  type="number"
                  min="0"
                  value={exerciseMinutes}
                  onChange={(e) => setExerciseMinutes(e.target.value)}
                />
              </div>
            </>
          )}
          {kind === "nutrition" && (
            <>
              <div className="flex flex-col gap-2">
                <Label htmlFor="mealsLoggedCount">Refeições feitas</Label>
                <Input
                  id="mealsLoggedCount"
                  type="number"
                  min="0"
                  value={mealsLoggedCount}
                  onChange={(e) => setMealsLoggedCount(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="nutritionNotes">Observações</Label>
                <Input
                  id="nutritionNotes"
                  placeholder="comi bem, pedi fora..."
                  value={nutritionNotes}
                  onChange={(e) => setNutritionNotes(e.target.value)}
                />
              </div>
            </>
          )}
          {kind === "work" && (
            <>
              <div className="flex flex-col gap-2">
                <Label htmlFor="workHours">Horas de trabalho</Label>
                <Input
                  id="workHours"
                  type="number"
                  step="0.5"
                  min="0"
                  max="24"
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
                  min="0"
                  max="24"
                  value={personalHours}
                  onChange={(e) => setPersonalHours(e.target.value)}
                />
              </div>
            </>
          )}
          <DialogFooter>
            <Button type="submit" disabled={saving}>
              {saving ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
