"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pie, PieChart, Cell, ResponsiveContainer } from "recharts";

const COLORS = [
  "var(--color-primary)",
  "#3b82f6",
  "#22c55e",
  "#f59e0b",
  "#8b5cf6",
];

const data = [
  { name: "Direct", value: 300.56 },
  { name: "Affiliate", value: 153.18 },
  { name: "Sponsored", value: 154.02 },
  { name: "E-mail", value: 48.96 },
];

export function TotalSalesDonut() {
  const centerPercent = Math.round(
    (data[0].value / data.reduce((a, b) => a + b.value, 0)) * 100
  );

  return (
    <Card className="h-full border-none shadow-none">
      <CardHeader>
        <CardTitle className="text-base">Total Sales</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="relative h-40 w-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={3}
              >
                {data.map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-lg font-semibold">{centerPercent}%</div>
              <div className="text-muted-foreground text-xs">Direct</div>
            </div>
          </div>
        </div>
        <ul className="space-y-2 text-sm">
          {data.map((d, i) => (
            <li
              key={d.name}
              className="flex items-center justify-between gap-3"
            >
              <span className="flex items-center gap-2">
                <span
                  className="inline-block size-2 rounded-full"
                  style={{ background: COLORS[i] }}
                />
                {d.name}
              </span>
              <span className="tabular-nums">${d.value.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
