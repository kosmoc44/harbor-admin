import { CalendarDaysIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { monthGoals } from "@/lib/data";
import { cn, currency } from "@/lib/utils";

const { month, daysPassed, daysInMonth, items } = monthGoals;
const pace = daysPassed / daysInMonth;

export function GoalsCard() {
  return (
    <Card className="gap-5">
      <CardHeader>
        <CardTitle>{month} goals</CardTitle>
        <CardDescription>
          Day {daysPassed} of {daysInMonth}. Targets are last month plus 10%.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5">
        {items.map((g) => {
          const share = g.value / g.target;
          const ahead = share >= pace;
          const format = (n: number) => (g.money ? currency.format(n) : n.toLocaleString("en-US"));
          return (
            <div key={g.key} className="grid gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-medium">{g.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-px text-[11px] font-medium",
                    share >= 1
                      ? "bg-success/12 text-success"
                      : ahead
                        ? "bg-chart-1/12 text-chart-1"
                        : "bg-warning/15 text-warning",
                  )}
                >
                  {share >= 1 ? "Reached" : ahead ? "On track" : "Behind"}
                </span>
                <span className="ml-auto text-sm tabular-nums">
                  <span className="font-semibold">{format(g.value)}</span>
                  <span className="text-muted-foreground"> / {format(g.target)}</span>
                </span>
              </div>
              <div
                className="relative h-2 rounded-full bg-muted"
                role="progressbar"
                aria-label={`${g.label} goal`}
                aria-valuemin={0}
                aria-valuemax={g.target}
                aria-valuenow={g.value}
              >
                <div
                  className={cn("h-full rounded-full", share >= 1 ? "bg-success" : ahead ? "bg-chart-1" : "bg-warning")}
                  style={{ width: `${Math.min(share, 1) * 100}%` }}
                />
                <span
                  className="absolute -top-1 h-4 w-0.5 rounded-full bg-foreground/70"
                  style={{ left: `calc(${pace * 100}% - 1px)` }}
                  aria-hidden
                />
              </div>
              <span className="text-xs text-muted-foreground tabular-nums">{Math.round(share * 100)}% of target</span>
            </div>
          );
        })}
        <p className="mt-auto flex items-start gap-2 rounded-lg bg-muted/50 px-3 py-2.5 text-xs text-muted-foreground">
          <CalendarDaysIcon className="mt-px size-3.5 shrink-0" />
          The small line on each bar shows where you should be by today to hit the target.
        </p>
      </CardContent>
    </Card>
  );
}
