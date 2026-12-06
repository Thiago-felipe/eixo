import { Moon, Dumbbell, Utensils, Briefcase, type LucideIcon } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { dateOnly, formatDateLabel, formatShortDateLabel, lastNDays } from "@/lib/dates";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QuickLogDialog } from "@/components/quick-log-dialog";
import { WeeklyChart, type WeeklyChartPoint } from "@/components/weekly-chart";

function SummaryRow({
  icon: Icon,
  color,
  label,
  value,
}: {
  icon: LucideIcon;
  color: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-full"
        style={{ backgroundColor: `color-mix(in oklch, ${color} 16%, transparent)`, color }}
      >
        <Icon className="size-4" />
      </span>
      <p className="text-sm">
        <span className="text-muted-foreground">{label}: </span>
        {value}
      </p>
    </div>
  );
}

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
        <QuickLogDialog kind="sleep" current={log ?? undefined} />
        <QuickLogDialog kind="exercise" current={log ?? undefined} />
        <QuickLogDialog kind="nutrition" current={log ?? undefined} />
        <QuickLogDialog kind="work" current={log ?? undefined} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Resumo de hoje</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <SummaryRow
            icon={Moon}
            color="var(--area-health-sleep)"
            label="Sono"
            value={
              log?.sleepHours != null
                ? `${log.sleepHours}h (qualidade ${log.sleepQuality ?? "-"}/5)`
                : "ainda não registrado"
            }
          />
          <SummaryRow
            icon={Dumbbell}
            color="var(--area-exercise)"
            label="Exercício"
            value={
              log?.exerciseMinutes != null
                ? `${log.exerciseType ?? "atividade"} - ${log.exerciseMinutes}min`
                : "ainda não registrado"
            }
          />
          <SummaryRow
            icon={Utensils}
            color="var(--area-nutrition)"
            label="Alimentação"
            value={
              log?.mealsLoggedCount != null
                ? `${log.mealsLoggedCount} refeições${log.nutritionNotes ? ` - ${log.nutritionNotes}` : ""}`
                : "ainda não registrado"
            }
          />
          <SummaryRow
            icon={Briefcase}
            color="var(--area-work)"
            label="Trabalho x pessoal"
            value={
              log?.workHours != null || log?.personalHours != null
                ? `${log.workHours ?? "-"}h trabalho / ${log.personalHours ?? "-"}h pessoal`
                : "ainda não registrado"
            }
          />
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
