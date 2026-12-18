"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, ReferenceLine, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SeriesToggle, useHiddenSeries } from "@/components/overview/stat-strip";
import { dailyOrders } from "@/lib/data";

const config = {
  online: { label: "Online store", color: "var(--chart-1)" },
  marketplace: { label: "Marketplace", color: "var(--chart-2)" },
  wholesale: { label: "Wholesale", color: "var(--chart-3)" },
} satisfies ChartConfig;
type Key = keyof typeof config;
const keys = Object.keys(config) as Key[];

export function OrdersChart() {
  const [range, setRange] = React.useState("30");
  const [hidden, toggle] = useHiddenSeries();
  const data = dailyOrders.slice(-Number(range));
  const shown = keys.filter((k) => !hidden.has(k));
  const sumOf = (k: Key) => data.reduce((s, d) => s + d[k], 0);
  const total = shown.reduce((s, k) => s + sumOf(k), 0);
  const average = total / data.length;
  const busiest = data.reduce((a, b) => (shown.reduce((s, k) => s + b[k], 0) > shown.reduce((s, k) => s + a[k], 0) ? b : a));
  const top = shown[shown.length - 1];

  return (
    <Card className="gap-4 lg:col-span-2">
      <CardHeader>
        <CardTitle>Orders per day</CardTitle>
        <CardDescription>
          <span className="font-medium text-foreground tabular-nums">{total}</span> orders in the last {range} days, about{" "}
          {average.toFixed(1)} a day. Busiest day: {busiest.label}.
        </CardDescription>
        <CardAction>
          <Tabs value={range} onValueChange={setRange}>
            <TabsList className="h-8">
              {["7", "14", "30"].map((r) => (
                <TabsTrigger key={r} value={r} className="px-2 text-xs" aria-label={`${r} days`}>
                  {r}D
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <div className="flex flex-1 flex-col gap-3 px-6">
        <SeriesToggle
          items={keys.map((key) => ({ key, ...config[key], value: sumOf(key) }))}
          hidden={hidden}
          onToggle={toggle}
        />
        <ChartContainer config={config} className="aspect-auto min-h-60 flex-1">
          <BarChart data={data} margin={{ left: 0, right: 8, top: 12 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={16} />
            <YAxis tickLine={false} axisLine={false} width={28} allowDecimals={false} />
            <Tooltip content={<ChartTooltipContent />} />
            {shown.length > 0 && (
              <ReferenceLine
                y={average}
                stroke="var(--muted-foreground)"
                strokeOpacity={0.6}
                strokeDasharray="4 4"
                label={{ value: "avg", position: "insideTopRight", fontSize: 11, fill: "var(--muted-foreground)" }}
              />
            )}
            {keys.map((k) => (
              <Bar
                key={k}
                dataKey={k}
                stackId="a"
                hide={hidden.has(k)}
                fill={`var(--color-${k})`}
                radius={k === top ? [4, 4, 0, 0] : 0}
                maxBarSize={28}
              />
            ))}
          </BarChart>
        </ChartContainer>
      </div>
    </Card>
  );
}
