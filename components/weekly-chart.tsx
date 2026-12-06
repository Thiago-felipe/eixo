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

export function WeeklyChart({ data }: { data: WeeklyChartPoint[] }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
          <XAxis dataKey="label" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="sleepHours" name="Sono" stroke="var(--chart-1)" connectNulls />
          <Line type="monotone" dataKey="workHours" name="Trabalho" stroke="var(--chart-2)" connectNulls />
          <Line
            type="monotone"
            dataKey="personalHours"
            name="Pessoal"
            stroke="var(--chart-3)"
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
