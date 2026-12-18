import * as React from "react";
import { cn } from "@/lib/utils";

/** A row of small numbers under a card's title, split by thin lines. */
export function StatStrip({
  stats,
  className,
}: {
  stats: { label: string; value: React.ReactNode; note?: React.ReactNode }[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 border-y bg-muted/25 sm:grid-cols-4 [&>div]:border-border max-sm:[&>div:nth-child(odd)]:border-r max-sm:[&>div:nth-child(-n+2)]:border-b sm:[&>div:not(:last-child)]:border-r",
        className,
      )}
    >
      {stats.map((s) => (
        <div key={s.label} className="grid gap-1 px-4 py-3 sm:px-5">
          <span className="text-xs text-muted-foreground">{s.label}</span>
          <span className="text-base font-semibold tracking-tight tabular-nums">{s.value}</span>
          {s.note && <span className="text-xs text-muted-foreground">{s.note}</span>}
        </div>
      ))}
    </div>
  );
}

/** Legend buttons that show or hide a series on a chart. */
export function SeriesToggle({
  items,
  hidden,
  onToggle,
}: {
  items: { key: string; label: string; color: string; value?: React.ReactNode }[];
  hidden: Set<string>;
  onToggle: (key: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const off = hidden.has(item.key);
        return (
          <button
            key={item.key}
            type="button"
            aria-pressed={!off}
            onClick={() => onToggle(item.key)}
            className={cn(
              "inline-flex h-7 items-center gap-1.5 rounded-full border bg-background px-2.5 text-xs font-medium transition-colors hover:bg-accent",
              off && "text-muted-foreground opacity-60 [&>span:first-child]:bg-muted-foreground/40!",
            )}
          >
            <span className="size-2 rounded-full" style={{ background: item.color }} />
            {item.label}
            {item.value !== undefined && <span className="text-muted-foreground tabular-nums">{item.value}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function useHiddenSeries() {
  const [hidden, setHidden] = React.useState<Set<string>>(new Set());
  const toggle = React.useCallback((key: string) => {
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);
  return [hidden, toggle] as const;
}
