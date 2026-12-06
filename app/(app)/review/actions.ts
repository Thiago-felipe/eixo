"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export type WeeklyReviewInput = Partial<{
  overallRating: number;
  wins: string;
  challenges: string;
  nextWeekIntentions: string;
}>;

export async function upsertWeeklyReview(weekStartDate: Date, data: WeeklyReviewInput) {
  await prisma.weeklyReview.upsert({
    where: { weekStartDate },
    create: { weekStartDate, ...data },
    update: data,
  });
  revalidatePath("/review");
}
