"use client";

import * as React from "react";
import { ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

export type ChartConfig = Record<string, { label: string; color: string }>;

const ChartContext = React.createContext<ChartConfig | null>(null);

function useChartConfig() {
  const config = React.useContext(ChartContext);
  if (!config) throw new Error("useChartConfig must be used inside <ChartContainer />");
  return config;
}

/**
 * Wraps a Recharts chart, exposes each series color as a CSS variable
 * (`--color-<key>`) and makes the chart responsive.
 */
function ChartContainer({
  config,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig;
  children: React.ReactElement;
}) {
  const style = Object.fromEntries(
    Object.entries(config).map(([key, value]) => [`--color-${key}`, value.color]),
  ) as React.CSSProperties;

  return (
    <ChartContext.Provider value={config}>
      <div
        data-slot="chart"
        style={style}
        className={cn(
          "aspect-video w-full text-xs",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line]:stroke-border/70",
          "[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border",
          "[&_.recharts-sector]:outline-hidden [&_.recharts-surface]:outline-hidden [&_.recharts-layer]:outline-hidden",
          className,
        )}
        {...props}
      >
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

type TooltipItem = {
  dataKey?: string | number;
  name?: string | number;
  value?: number | string;
  color?: string;
  payload?: Record<string, unknown> & { fill?: string };
};

function ChartTooltipContent({
  active,
  payload,
  label,
  valueFormatter = (v) => String(v),
  labelKey,
}: {
  active?: boolean;
  payload?: readonly TooltipItem[];
  label?: string | number;
  valueFormatter?: (value: number | string) => string;
  labelKey?: string;
}) {
  const config = useChartConfig();
  if (!active || !payload?.length) return null;

  const heading = labelKey ? String(payload[0]?.payload?.[labelKey] ?? "") : label;

  return (
    <div className="grid min-w-36 gap-1.5 rounded-lg border bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-lg">
      {heading !== undefined && heading !== "" && <div className="font-medium">{heading}</div>}
      {payload.map((item, i) => {
        const key = String(item.dataKey ?? item.name ?? i);
        const entry = config[key] ?? config[String(item.name)];
        const color = item.payload?.fill ?? item.color ?? entry?.color;
        return (
          <div key={key} className="flex items-center gap-2">
            <span className="size-2.5 shrink-0 rounded-[2px]" style={{ background: color }} />
            <span className="text-muted-foreground">{entry?.label ?? item.name}</span>
            <span className="ml-auto font-mono font-medium tabular-nums">
              {item.value !== undefined ? valueFormatter(item.value) : ""}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function ChartLegend({ config, keys }: { config: ChartConfig; keys?: string[] }) {
  const list = keys ?? Object.keys(config);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 pt-3 text-xs">
      {list.map((key) => (
        <div key={key} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-[2px]" style={{ background: config[key]?.color }} />
          <span className="text-muted-foreground">{config[key]?.label}</span>
        </div>
      ))}
    </div>
  );
}

export { ChartContainer, ChartTooltipContent, ChartLegend, useChartConfig };
