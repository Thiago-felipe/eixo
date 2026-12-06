import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatWeekLabel } from "@/lib/dates";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReviewForm } from "../review-form";

export default async function ReviewWeekPage({
  params,
}: {
  params: Promise<{ weekStartDate: string }>;
}) {
  const { weekStartDate: weekStartDateParam } = await params;
  const weekStartDate = new Date(`${weekStartDateParam}T00:00:00.000Z`);

  if (Number.isNaN(weekStartDate.getTime())) {
    notFound();
  }

  const review = await prisma.weeklyReview.findUnique({ where: { weekStartDate } });

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">Revisão da semana — {formatWeekLabel(weekStartDate)}</h1>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Registro</CardTitle>
        </CardHeader>
        <CardContent>
          <ReviewForm weekStartDate={weekStartDate} current={review} />
        </CardContent>
      </Card>
    </div>
  );
}
