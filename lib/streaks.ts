import { mondayOf, toDateKey } from "@/lib/dates";
import type { HabitFrequency } from "@/app/generated/prisma/enums";

interface EntryLike {
  date: Date;
  completed: boolean;
}

function dailyStreak(entries: EntryLike[], today: Date): number {
  const completedDates = new Set(entries.filter((e) => e.completed).map((e) => toDateKey(e.date)));

  const cursor = new Date(today);
  if (!completedDates.has(toDateKey(cursor))) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  let streak = 0;
  while (completedDates.has(toDateKey(cursor))) {
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

function weeklyStreak(entries: EntryLike[], targetPerWeek: number, today: Date): number {
  const countsByWeek = new Map<string, number>();
  for (const entry of entries) {
    if (!entry.completed) continue;
    const weekKey = toDateKey(mondayOf(entry.date));
    countsByWeek.set(weekKey, (countsByWeek.get(weekKey) ?? 0) + 1);
  }

  let cursor = mondayOf(today);
  let streak = 0;

  if ((countsByWeek.get(toDateKey(cursor)) ?? 0) >= targetPerWeek) {
    streak++;
  }

  cursor = new Date(cursor);
  cursor.setUTCDate(cursor.getUTCDate() - 7);
  while ((countsByWeek.get(toDateKey(cursor)) ?? 0) >= targetPerWeek) {
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 7);
  }

  return streak;
}

export function calculateStreak(
  habit: { frequency: HabitFrequency; targetPerWeek: number | null },
  entries: EntryLike[],
  today: Date
): number {
  if (habit.frequency === "WEEKLY") {
    return weeklyStreak(entries, habit.targetPerWeek ?? 1, today);
  }
  return dailyStreak(entries, today);
}
