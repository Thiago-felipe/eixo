"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { dateOnly } from "@/lib/dates";

export type DailyLogInput = Partial<{
  sleepHours: number;
  sleepQuality: number;
  exerciseType: string;
  exerciseMinutes: number;
  mealsLoggedCount: number;
  nutritionNotes: string;
  workHours: number;
  personalHours: number;
  mood: number;
  notes: string;
}>;

export async function upsertDailyLog(data: DailyLogInput) {
  const date = dateOnly();
  await prisma.dailyLog.upsert({
    where: { date },
    create: { date, ...data },
    update: data,
  });
  revalidatePath("/");
  revalidatePath("/log");
}
