import { prisma } from "@/lib/prisma";
import { dateOnly, toDateKey } from "@/lib/dates";
import { calculateStreak } from "@/lib/streaks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HabitCheckItem } from "./habit-check-item";
import { AddHabitForm } from "./add-habit-form";

export default async function HabitsPage() {
  const today = dateOnly();
  const historyCutoff = new Date(today);
  historyCutoff.setUTCDate(historyCutoff.getUTCDate() - 90);

  const habits = await prisma.habit.findMany({
    where: { active: true },
    include: { entries: { where: { date: { gte: historyCutoff } } } },
    orderBy: { createdAt: "asc" },
  });

  const todayKey = toDateKey(today);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">Hábitos</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Hoje</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {habits.length === 0 && (
            <p className="text-sm text-muted-foreground">Nenhum hábito ainda. Adicione um abaixo.</p>
          )}
          {habits.map((habit) => {
            const streak = calculateStreak(habit, habit.entries, today);
            const completedToday = habit.entries.some(
              (entry) => toDateKey(entry.date) === todayKey && entry.completed
            );
            return (
              <HabitCheckItem
                key={habit.id}
                habitId={habit.id}
                name={habit.name}
                area={habit.area}
                streak={streak}
                completedToday={completedToday}
              />
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Adicionar hábito</CardTitle>
        </CardHeader>
        <CardContent>
          <AddHabitForm />
        </CardContent>
      </Card>
    </div>
  );
}
