import { prisma } from "@/lib/prisma";
import { dateOnly, formatDateLabel, formatShortDateLabel, lastNDays } from "@/lib/dates";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QuickLogDialog } from "@/components/quick-log-dialog";
import { WeeklyChart, type WeeklyChartPoint } from "@/components/weekly-chart";

export default async function DashboardPage() {
  const today = dateOnly();
  const days = lastNDays(7, today);

  const [log, weekLogs] = await Promise.all([
    prisma.dailyLog.findUnique({ where: { date: today } }),
    prisma.dailyLog.findMany({
      where: { date: { gte: days[0], lte: days[days.length - 1] } },
    }),
  ]);

  const logsByDate = new Map(weekLogs.map((entry) => [entry.date.toISOString().slice(0, 10), entry]));

  const chartData: WeeklyChartPoint[] = days.map((day) => {
    const entry = logsByDate.get(day.toISOString().slice(0, 10));
    return {
      label: formatShortDateLabel(day),
      sleepHours: entry?.sleepHours ?? null,
      workHours: entry?.workHours ?? null,
      personalHours: entry?.personalHours ?? null,
    };
  });

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold capitalize">{formatDateLabel(today)}</h1>

      <div className="flex gap-3">
        <QuickLogDialog kind="sleep" triggerLabel="😴 Sono" current={log ?? undefined} />
        <QuickLogDialog kind="exercise" triggerLabel="🏃 Exercício" current={log ?? undefined} />
        <QuickLogDialog kind="nutrition" triggerLabel="🍽️ Alimentação" current={log ?? undefined} />
        <QuickLogDialog kind="work" triggerLabel="💼 Trabalho" current={log ?? undefined} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Resumo de hoje</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 text-sm">
          <p>
            Sono:{" "}
            {log?.sleepHours != null
              ? `${log.sleepHours}h (qualidade ${log.sleepQuality ?? "-"}/5)`
              : "ainda não registrado"}
          </p>
          <p>
            Exercício:{" "}
            {log?.exerciseMinutes != null
              ? `${log.exerciseType ?? "atividade"} - ${log.exerciseMinutes}min`
              : "ainda não registrado"}
          </p>
          <p>
            Alimentação:{" "}
            {log?.mealsLoggedCount != null
              ? `${log.mealsLoggedCount} refeições${log.nutritionNotes ? ` - ${log.nutritionNotes}` : ""}`
              : "ainda não registrado"}
          </p>
          <p>
            Trabalho x pessoal:{" "}
            {log?.workHours != null || log?.personalHours != null
              ? `${log.workHours ?? "-"}h trabalho / ${log.personalHours ?? "-"}h pessoal`
              : "ainda não registrado"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Últimos 7 dias</CardTitle>
        </CardHeader>
        <CardContent>
          <WeeklyChart data={chartData} />
        </CardContent>
      </Card>
    </div>
  );
}
