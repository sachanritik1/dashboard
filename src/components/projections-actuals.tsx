"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartTooltip,
  ChartTooltipContent,
  ChartContainer,
  type ChartConfig,
} from "@/components/ui/chart";

const chartData = [
  { month: "Jan", actual: 24, proj: 30 },
  { month: "Feb", actual: 26, proj: 28 },
  { month: "Mar", actual: 22, proj: 27 },
  { month: "Apr", actual: 25, proj: 29 },
  { month: "May", actual: 21, proj: 28 },
  { month: "Jun", actual: 24, proj: 26 },
];

const config = {
  proj: { label: "Projected", color: "var(--primary)" },
  actual: { label: "Actual", color: "hsl(var(--muted-foreground))" },
} satisfies ChartConfig;

export function ProjectionsActualsCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-base">Projections vs Actuals</CardTitle>
      </CardHeader>
      <CardContent className="pb-6">
        <ChartContainer config={config} className="h-[180px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barCategoryGap={12}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="proj"
                fill="var(--color-proj)"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="actual"
                fill="var(--color-actual)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
