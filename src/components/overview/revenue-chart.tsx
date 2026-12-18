"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, ReferenceLine, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DeltaPill } from "@/components/overview/kpi-cards";
import { SeriesToggle, StatStrip, useHiddenSeries } from "@/components/overview/stat-strip";
import { monthlyRevenue } from "@/lib/data";
import { compact, currency } from "@/lib/utils";

const config = {
  thisYear: { label: "2026", color: "var(--chart-1)" },
  lastYear: { label: "2025", color: "var(--chart-5)" },
} satisfies ChartConfig;

const ranges = { "12": "12 months", "6": "6 months", "3": "3 months" } as const;

export function RevenueChart() {
  const [range, setRange] = React.useState<keyof typeof ranges>("12");
  const [hidden, toggle] = useHiddenSeries();
  const data = monthlyRevenue.slice(-Number(range));
  const thisYear = data.reduce((s, m) => s + m.thisYear, 0);
  const lastYear = data.reduce((s, m) => s + m.lastYear, 0);
  const best = data.reduce((a, b) => (b.thisYear > a.thisYear ? b : a));
  const average = thisYear / data.length;

  return (
    <Card className="gap-0 overflow-hidden pb-0 lg:col-span-2">
      <CardHeader className="pb-4">
        <CardTitle>Revenue</CardTitle>
        <CardDescription>Paid orders by month, compared with last year</CardDescription>
        <CardAction>
          <Tabs value={range} onValueChange={(v) => setRange(v as keyof typeof ranges)}>
            <TabsList className="h-8">
              {Object.keys(ranges).map((r) => (
                <TabsTrigger key={r} value={r} className="px-2 text-xs" aria-label={ranges[r as keyof typeof ranges]}>
                  {r}M
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <StatStrip
        stats={[
          { label: "2026", value: currency.format(thisYear) },
          { label: "2025, same months", value: currency.format(lastYear) },
          { label: "Change", value: <DeltaPill change={((thisYear - lastYear) / lastYear) * 100} className="text-sm" /> },
          { label: "Best month", value: `${best.month} · ${currency.format(best.thisYear)}` },
        ]}
      />
      <div className="grid gap-3 px-6 pt-4 pb-5">
        <SeriesToggle
          items={(Object.keys(config) as (keyof typeof config)[]).map((key) => ({ key, ...config[key] }))}
          hidden={hidden}
          onToggle={toggle}
        />
        <ChartContainer config={config} className="aspect-auto h-64">
          <AreaChart data={data} margin={{ left: 0, right: 8, top: 12 }}>
            <defs>
              {Object.keys(config).map((key) => (
                <linearGradient key={key} id={`fill-${key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={`var(--color-${key})`} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={`var(--color-${key})`} stopOpacity={0.02} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(v: number) => `$${compact.format(v)}`} />
            <Tooltip content={<ChartTooltipContent valueFormatter={(v) => currency.format(Number(v))} />} />
            {!hidden.has("thisYear") && (
              <ReferenceLine
                y={average}
                stroke="var(--muted-foreground)"
                strokeOpacity={0.6}
                strokeDasharray="4 4"
                label={{ value: `avg ${currency.format(average)}`, position: "insideTopRight", fontSize: 11, fill: "var(--muted-foreground)" }}
              />
            )}
            <Area
              dataKey="lastYear"
              type="monotone"
              hide={hidden.has("lastYear")}
              stroke="var(--color-lastYear)"
              strokeDasharray="4 4"
              fill="url(#fill-lastYear)"
              strokeWidth={1.5}
            />
            <Area
              dataKey="thisYear"
              type="monotone"
              hide={hidden.has("thisYear")}
              stroke="var(--color-thisYear)"
              fill="url(#fill-thisYear)"
              strokeWidth={2}
              activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--background)" }}
            />
          </AreaChart>
        </ChartContainer>
        <p className="text-xs text-muted-foreground">December counts orders up to Dec 15. The dashed line is the 2026 monthly average.</p>
      </div>
    </Card>
  );
}
