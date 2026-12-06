import { prisma } from "@/lib/prisma";
import { dateOnly, formatDateLabel } from "@/lib/dates";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DailyLogForm } from "./daily-log-form";

export default async function LogPage() {
  const today = dateOnly();
  const log = await prisma.dailyLog.findUnique({ where: { date: today } });

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold capitalize">Diário de {formatDateLabel(today)}</h1>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Registro completo</CardTitle>
        </CardHeader>
        <CardContent>
          <DailyLogForm current={log} />
        </CardContent>
      </Card>
    </div>
  );
}
