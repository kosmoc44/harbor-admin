"use client";

import * as React from "react";
import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { salesByCategory } from "@/lib/data";
import { cn, compact, currency } from "@/lib/utils";

const config = {
  kitchen: { label: "Kitchen", color: "var(--chart-1)" },
  lighting: { label: "Lighting", color: "var(--chart-2)" },
  textiles: { label: "Textiles", color: "var(--chart-3)" },
  decor: { label: "Decor", color: "var(--chart-4)" },
  furniture: { label: "Furniture", color: "var(--chart-5)" },
} satisfies ChartConfig;

const total = salesByCategory.reduce((s, c) => s + c.sales, 0);
const sorted = [...salesByCategory].sort((a, b) => b.sales - a.sales);

export function CategoryChart() {
  const [active, setActive] = React.useState<string | null>(null);
  const focus = sorted.find((c) => c.category === active);

  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Sales by category</CardTitle>
        <CardDescription>Paid order lines this year</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="relative">
          <ChartContainer config={config} className="mx-auto aspect-square h-44">
            <PieChart>
              <Tooltip content={<ChartTooltipContent labelKey="category" valueFormatter={(v) => currency.format(Number(v))} />} />
              <Pie
                data={salesByCategory}
                dataKey="sales"
                nameKey="category"
                innerRadius="68%"
                outerRadius="96%"
                paddingAngle={2}
                cornerRadius={4}
                strokeWidth={0}
                onMouseEnter={(_, i) => setActive(salesByCategory[i].category)}
                onMouseLeave={() => setActive(null)}
              >
                {salesByCategory.map((entry) => (
                  <Cell key={entry.category} fill={entry.fill} opacity={active && active !== entry.category ? 0.35 : 1} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
            <span className="text-xs text-muted-foreground">{focus ? focus.category : "Total"}</span>
            <span className="text-xl font-semibold tabular-nums">${compact.format(focus ? focus.sales : total)}</span>
          </div>
        </div>
        <ul className="grid gap-2.5 text-sm">
          {sorted.map((c) => {
            const key = c.category.toLowerCase() as keyof typeof config;
            const share = (c.sales / total) * 100;
            return (
              <li
                key={c.category}
                onMouseEnter={() => setActive(c.category)}
                onMouseLeave={() => setActive(null)}
                className={cn("grid gap-1 transition-opacity", active && active !== c.category && "opacity-50")}
              >
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ background: config[key].color }} />
                  <span>{c.category}</span>
                  <span className="ml-auto text-muted-foreground tabular-nums">{currency.format(c.sales)}</span>
                  <span className="w-9 text-right font-medium tabular-nums">{share.toFixed(0)}%</span>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
