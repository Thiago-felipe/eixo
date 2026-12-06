"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { Area, TaskStatus } from "@/app/generated/prisma/enums";

export async function createTask(data: { title: string; area: Area; description?: string }) {
  await prisma.task.create({ data });
  revalidatePath("/tasks");
}

export async function updateTaskStatus(taskId: string, status: TaskStatus) {
  await prisma.task.update({ where: { id: taskId }, data: { status } });
  revalidatePath("/tasks");
}

export async function deleteTask(taskId: string) {
  await prisma.task.delete({ where: { id: taskId } });
  revalidatePath("/tasks");
}
