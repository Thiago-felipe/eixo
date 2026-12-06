"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { upsertWeeklyReview } from "./actions";
import type { WeeklyReviewModel as WeeklyReview } from "@/app/generated/prisma/models";

export function ReviewForm({
  weekStartDate,
  current,
}: {
  weekStartDate: Date;
  current: WeeklyReview | null;
}) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [overallRating, setOverallRating] = useState(current?.overallRating?.toString() ?? "");
  const [wins, setWins] = useState(current?.wins ?? "");
  const [challenges, setChallenges] = useState(current?.challenges ?? "");
  const [nextWeekIntentions, setNextWeekIntentions] = useState(current?.nextWeekIntentions ?? "");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setSaved(false);

    await upsertWeeklyReview(weekStartDate, {
      overallRating: overallRating ? Number(overallRating) : undefined,
      wins: wins || undefined,
      challenges: challenges || undefined,
      nextWeekIntentions: nextWeekIntentions || undefined,
    });

    setSaving(false);
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="overallRating">Nota geral da semana (1-5)</Label>
        <Input
          id="overallRating"
          type="number"
          min="1"
          max="5"
          value={overallRating}
          onChange={(e) => setOverallRating(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="wins">Vitórias</Label>
        <Textarea id="wins" value={wins} onChange={(e) => setWins(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="challenges">Desafios</Label>
        <Textarea id="challenges" value={challenges} onChange={(e) => setChallenges(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="nextWeekIntentions">Intenções para a próxima semana</Label>
        <Textarea
          id="nextWeekIntentions"
          value={nextWeekIntentions}
          onChange={(e) => setNextWeekIntentions(e.target.value)}
        />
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
