"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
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

// Colors: keep the soft blue identical across light/dark for consistency.
// "actual" gets a single color so it doesn't shift with theme; "proj" stays a neutral gray.
const config = {
  actual: {
    label: "Actual",
    color: "oklch(0.78 0.07 240)", // soft blue (same in light/dark)
  },
  proj: {
    label: "Projected",
    theme: {
      light: "oklch(0.58 0 0)", // medium gray cap in light
      dark: "oklch(0.46 0 0)", // darker gray cap in dark
    },
  },
} satisfies ChartConfig;

export function ProjectionsActualsCard() {
  // Build a stacked dataset: base is Actual, cap is the difference to reach Projected
  const stackedData = chartData.map((d) => ({
    ...d,
    projCap: Math.max((d.proj ?? 0) - (d.actual ?? 0), 0),
  }));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-base">Projections vs Actuals</CardTitle>
      </CardHeader>
      <CardContent className="pb-6">
        <ChartContainer config={config} className="h-[180px] w-full">
          <BarChart data={stackedData} barCategoryGap={24}>
            <CartesianGrid vertical={false} />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={34}
              domain={[0, 30]}
              tickFormatter={(v) => (v === 0 ? "0" : `${v}M`)}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            {/* Base actuals (light blue) */}
            <Bar
              name="actual"
              dataKey="actual"
              fill="var(--color-actual)"
              stackId="a"
              radius={[6, 6, 0, 0]}
            />
            {/* Cap = Projected - Actual (gray) */}
            <Bar
              name="proj"
              dataKey="projCap"
              fill="var(--color-proj)"
              stackId="a"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
