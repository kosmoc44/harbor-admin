"use client";

import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { monthlyRevenue } from "@/lib/data";
import { compact, currency } from "@/lib/utils";

const config = {
  thisYear: { label: "2026", color: "var(--chart-1)" },
  lastYear: { label: "2025", color: "var(--chart-5)" },
} satisfies ChartConfig;

const yearTotal = monthlyRevenue.reduce((s, m) => s + m.thisYear, 0);
const lastTotal = monthlyRevenue.reduce((s, m) => s + m.lastYear, 0);

export function RevenueChart() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Revenue</CardTitle>
        <CardDescription>
          {currency.format(yearTotal)} this year so far, {(((yearTotal - lastTotal) / lastTotal) * 100).toFixed(1)}% more than
          2025
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-72">
          <AreaChart data={monthlyRevenue} margin={{ left: 0, right: 8, top: 8 }}>
            <defs>
              {Object.keys(config).map((key) => (
                <linearGradient key={key} id={`fill-${key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={`var(--color-${key})`} stopOpacity={0.35} />
                  <stop offset="95%" stopColor={`var(--color-${key})`} stopOpacity={0.02} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={44}
              tickFormatter={(v: number) => `$${compact.format(v)}`}
            />
            <Tooltip content={<ChartTooltipContent valueFormatter={(v) => currency.format(Number(v))} />} />
            <Area
              dataKey="lastYear"
              type="monotone"
              stroke="var(--color-lastYear)"
              strokeDasharray="4 4"
              fill="url(#fill-lastYear)"
              strokeWidth={1.5}
            />
            <Area
              dataKey="thisYear"
              type="monotone"
              stroke="var(--color-thisYear)"
              fill="url(#fill-thisYear)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
        <ChartLegend config={config} />
      </CardContent>
    </Card>
  );
}
