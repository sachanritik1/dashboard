"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, Line, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "Revenue area chart with projection";

const chartData = [
  { month: "Jan", current: 12, previous: 9, projection: null },
  { month: "Feb", current: 10, previous: 12, projection: null },
  { month: "Mar", current: 8, previous: 14, projection: null },
  { month: "Apr", current: 13, previous: 12, projection: 14 },
  { month: "May", current: 18, previous: 20, projection: 20 },
  { month: "Jun", current: 24, previous: 22, projection: 26 },
];

const chartConfig = {
  current: {
    label: (
      <span className="flex items-center gap-1">
        <span>Current Week</span>
        <span className="text-muted-foreground">$58,211</span>
      </span>
    ),
    // Use the CSS variable directly so it resolves properly in light/dark themes
    color: "var(--foreground)",
  },
  previous: {
    label: (
      <span className="flex items-center gap-1">
        <span>Previous Week</span>
        <span className="text-muted-foreground">$68,768</span>
      </span>
    ),
    color: "var(--primary)",
  },
  // Use the CSS variable directly for projection as well
  projection: { label: "Projected", color: "var(--foreground)" },
} satisfies ChartConfig;

export function ChartAreaInteractive() {
  return (
    <Card className="@container/card h-full">
      <CardHeader>
        <CardTitle>Revenue</CardTitle>
      </CardHeader>
      <CardContent className="px-2 pt-2 sm:px-6 sm:pt-4 h-full">
        <ChartContainer config={chartConfig} className="h-full w-full">
          <AreaChart data={chartData} margin={{ left: 0, right: 0 }}>
            <defs>
              <linearGradient id="fillPrevious" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-previous)"
                  stopOpacity={0.6}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-previous)"
                  stopOpacity={0.08}
                />
              </linearGradient>
              <linearGradient id="fillCurrent" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-current)"
                  stopOpacity={0.25}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-current)"
                  stopOpacity={0.03}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <YAxis
              domain={[0, 30]}
              tickLine={false}
              axisLine={false}
              width={30}
              tickFormatter={(v) => (v === 0 ? "0" : `${v}M`)}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            {/* Previous week (blue filled area) */}
            <Area
              dataKey="previous"
              type="natural"
              fill="url(#fillPrevious)"
              stroke="var(--color-previous)"
              strokeWidth={2}
            />
            {/* Current week (dark line + subtle fill) */}
            <Area
              dataKey="current"
              type="natural"
              fill="url(#fillCurrent)"
              stroke="var(--color-current)"
              strokeWidth={2}
            />
            {/* Projection (dashed line continuing) */}
            <Line
              dataKey="projection"
              type="natural"
              stroke="var(--color-projection)"
              strokeDasharray="4 4"
              strokeWidth={2}
              dot={false}
              connectNulls
              legendType="none"
            />
            <ChartLegend
              verticalAlign="top"
              align="left"
              content={<ChartLegendContent verticalAlign="top" />}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
