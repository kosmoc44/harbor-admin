"use client";

import { Area, AreaChart, Bar, BarChart, Tooltip, YAxis } from "recharts";
import { DollarSignIcon, MinusIcon, ReceiptIcon, ShoppingCartIcon, TrendingDownIcon, TrendingUpIcon, UserPlusIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { kpis, kpiTrend } from "@/lib/data";
import { cn, currency, currencyCents } from "@/lib/utils";

type Key = "revenue" | "orders" | "aov" | "customers";

const items: {
  key: Key;
  label: string;
  icon: React.ElementType;
  color: string;
  chart: "area" | "bar";
  format: (n: number) => string;
}[] = [
  { key: "revenue", label: "Revenue", icon: DollarSignIcon, color: "var(--chart-1)", chart: "area", format: (n) => currency.format(n) },
  { key: "orders", label: "Orders", icon: ShoppingCartIcon, color: "var(--chart-2)", chart: "bar", format: (n) => n.toLocaleString("en-US") },
  { key: "aov", label: "Average order", icon: ReceiptIcon, color: "var(--chart-3)", chart: "area", format: (n) => currencyCents.format(n) },
  { key: "customers", label: "New customers", icon: UserPlusIcon, color: "var(--chart-4)", chart: "bar", format: (n) => n.toString() },
];

export function DeltaPill({ change, className }: { change: number; className?: string }) {
  const flat = Math.abs(change) < 0.05;
  const up = change > 0;
  const Icon = flat ? MinusIcon : up ? TrendingUpIcon : TrendingDownIcon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
        flat ? "bg-muted text-muted-foreground" : up ? "bg-success/12 text-success" : "bg-destructive/12 text-destructive",
        className,
      )}
    >
      <Icon className="size-3" />
      {flat ? "0%" : `${up ? "+" : ""}${change.toFixed(1)}%`}
    </span>
  );
}

function SparkTooltip({
  active,
  payload,
  format,
}: {
  active?: boolean;
  payload?: readonly { value?: number; payload?: { date: string } }[];
  format: (n: number) => string;
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0];
  const date = new Date(point.payload?.date ?? "").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  return (
    <div className="rounded-md border bg-popover px-2 py-1 text-xs shadow-md">
      <span className="text-muted-foreground">{date}</span>{" "}
      <span className="font-medium tabular-nums">{format(Number(point.value ?? 0))}</span>
    </div>
  );
}

export function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ key, label, icon: Icon, color, chart, format }) => {
        const kpi = kpis[key];
        const config = { [key]: { label, color } } satisfies ChartConfig;
        return (
          <Card key={key} className="gap-0 overflow-hidden py-0">
            <div className="flex items-center gap-2.5 px-4 pt-4">
              <span className="grid size-8 place-items-center rounded-lg border bg-muted/50 text-muted-foreground">
                <Icon className="size-4" />
              </span>
              <span className="text-sm font-medium text-muted-foreground">{label}</span>
              <DeltaPill change={kpi.change} className="ml-auto" />
            </div>
            <div className="px-4 pt-3">
              <p className="text-[1.75rem] leading-none font-semibold tracking-tight tabular-nums">{format(kpi.value)}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                <span className="tabular-nums">{format(kpi.previous)}</span> in the 30 days before
              </p>
            </div>
            <ChartContainer config={config} className="mt-3 aspect-auto h-16" aria-label={`${label}, last 30 days`}>
              {chart === "area" ? (
                <AreaChart data={kpiTrend} margin={{ top: 4, left: 0, right: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id={`spark-${key}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={color} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <YAxis hide domain={[0, "dataMax"]} />
                  <Tooltip content={<SparkTooltip format={format} />} cursor={{ stroke: "var(--border)" }} />
                  <Area dataKey={key} type="monotone" stroke={color} strokeWidth={1.75} fill={`url(#spark-${key})`} />
                </AreaChart>
              ) : (
                <BarChart data={kpiTrend} margin={{ top: 4, left: 4, right: 4, bottom: 0 }} barCategoryGap={2}>
                  <YAxis hide domain={[0, "dataMax"]} />
                  <Tooltip content={<SparkTooltip format={format} />} cursor={{ fill: "var(--muted)" }} />
                  <Bar dataKey={key} fill={color} fillOpacity={0.75} radius={[2, 2, 0, 0]} minPointSize={1} />
                </BarChart>
              )}
            </ChartContainer>
          </Card>
        );
      })}
    </div>
  );
}
