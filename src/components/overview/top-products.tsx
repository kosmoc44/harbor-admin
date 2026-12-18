import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { topProducts as top } from "@/lib/data";
import { currency } from "@/lib/utils";

const max = top[0].revenue;

export function TopProducts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top products</CardTitle>
        <CardDescription>By revenue this year</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-4">
          {top.map((p) => {
            const { revenue } = p;
            return (
              <li key={p.id} className="grid gap-1.5">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className="truncate font-medium">{p.name}</span>
                  <span className="shrink-0 tabular-nums">{currency.format(revenue)}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-chart-1" style={{ width: `${(revenue / max) * 100}%` }} />
                </div>
                <span className="text-xs text-muted-foreground">
                  {p.sold} sold · {p.category}
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
