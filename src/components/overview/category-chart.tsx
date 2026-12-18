"use client";

import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { salesByCategory } from "@/lib/data";
import { currency } from "@/lib/utils";

const config = {
  kitchen: { label: "Kitchen", color: "var(--chart-1)" },
  lighting: { label: "Lighting", color: "var(--chart-2)" },
  textiles: { label: "Textiles", color: "var(--chart-3)" },
  decor: { label: "Decor", color: "var(--chart-4)" },
  furniture: { label: "Furniture", color: "var(--chart-5)" },
} satisfies ChartConfig;

const total = salesByCategory.reduce((s, c) => s + c.sales, 0);

export function CategoryChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales by category</CardTitle>
        <CardDescription>Last 12 months</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="relative">
          <ChartContainer config={config} className="mx-auto aspect-square h-52">
            <PieChart>
              <Tooltip content={<ChartTooltipContent labelKey="category" valueFormatter={(v) => currency.format(Number(v))} />} />
              <Pie
                data={salesByCategory}
                dataKey="sales"
                nameKey="category"
                innerRadius="62%"
                outerRadius="92%"
                paddingAngle={2}
                strokeWidth={0}
              >
                {salesByCategory.map((entry) => (
                  <Cell key={entry.category} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
            <span className="text-2xl font-semibold tabular-nums">{currency.format(total / 1000)}k</span>
            <span className="text-xs text-muted-foreground">total sales</span>
          </div>
        </div>
        <ul className="grid gap-2 text-sm">
          {salesByCategory.map((c) => (
            <li key={c.category} className="flex items-center gap-2">
              <span className="size-2.5 rounded-[2px]" style={{ background: config[c.category.toLowerCase() as keyof typeof config].color }} />
              <span className="text-muted-foreground">{c.category}</span>
              <span className="ml-auto font-medium tabular-nums">{((c.sales / total) * 100).toFixed(0)}%</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
