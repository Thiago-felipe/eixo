import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { mondayOf, formatWeekLabel, toDateKey } from "@/lib/dates";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReviewForm } from "./review-form";

export default async function ReviewPage() {
  const weekStartDate = mondayOf();

  const [current, history] = await Promise.all([
    prisma.weeklyReview.findUnique({ where: { weekStartDate } }),
    prisma.weeklyReview.findMany({
      where: { weekStartDate: { lt: weekStartDate } },
      orderBy: { weekStartDate: "desc" },
      take: 12,
    }),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">Revisão da semana — {formatWeekLabel(weekStartDate)}</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Essa semana</CardTitle>
        </CardHeader>
        <CardContent>
          <ReviewForm weekStartDate={weekStartDate} current={current} />
        </CardContent>
      </Card>

      {history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Semanas anteriores</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {history.map((review) => (
              <Link
                key={toDateKey(review.weekStartDate)}
                href={`/review/${toDateKey(review.weekStartDate)}`}
                className="flex items-center justify-between rounded-md border p-2 text-sm hover:bg-accent"
              >
                <span>{formatWeekLabel(review.weekStartDate)}</span>
                <span className="text-muted-foreground">{review.overallRating ?? "-"}/5</span>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
