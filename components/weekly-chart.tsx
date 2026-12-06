"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export interface WeeklyChartPoint {
  label: string;
  sleepHours: number | null;
  workHours: number | null;
  personalHours: number | null;
}

const tooltipStyle = {
  backgroundColor: "var(--popover)",
  color: "var(--popover-foreground)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-md)",
  fontSize: 12,
};

export function WeeklyChart({ data }: { data: WeeklyChartPoint[] }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
          <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line
            type="monotone"
            dataKey="sleepHours"
            name="Sono"
            stroke="var(--chart-1)"
            strokeWidth={2}
            dot={{ r: 3, strokeWidth: 0, fill: "var(--chart-1)" }}
            activeDot={{ r: 5 }}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="personalHours"
            name="Pessoal"
            stroke="var(--chart-2)"
            strokeWidth={2}
            dot={{ r: 3, strokeWidth: 0, fill: "var(--chart-2)" }}
            activeDot={{ r: 5 }}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="workHours"
            name="Trabalho"
            stroke="var(--chart-3)"
            strokeWidth={2}
            dot={{ r: 3, strokeWidth: 0, fill: "var(--chart-3)" }}
            activeDot={{ r: 5 }}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
