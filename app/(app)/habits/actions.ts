"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { dateOnly } from "@/lib/dates";
import type { Area, HabitFrequency } from "@/app/generated/prisma/enums";

export async function createHabit(data: {
  name: string;
  area: Area;
  frequency: HabitFrequency;
  targetPerWeek?: number;
}) {
  await prisma.habit.create({ data });
  revalidatePath("/habits");
}

export async function setHabitEntry(habitId: string, completed: boolean) {
  const date = dateOnly();
  await prisma.habitEntry.upsert({
    where: { habitId_date: { habitId, date } },
    create: { habitId, date, completed },
    update: { completed },
  });
  revalidatePath("/habits");
}

export async function deactivateHabit(habitId: string) {
  await prisma.habit.update({ where: { id: habitId }, data: { active: false } });
  revalidatePath("/habits");
}
