import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { topProducts as top } from "@/lib/data";
import { currency } from "@/lib/utils";

const max = top[0].revenue;

export function TopProducts() {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Top products</CardTitle>
        <CardDescription>By revenue this year</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm" asChild className="text-muted-foreground">
            <Link href="/products">
              All <ArrowUpRightIcon />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ol className="grid gap-3.5">
          {top.map((p, i) => (
            <li key={p.id} className="flex items-center gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-md border bg-muted/40 text-xs font-medium text-muted-foreground tabular-nums">
                {i + 1}
              </span>
              <div className="grid min-w-0 flex-1 gap-1.5">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className="truncate font-medium">{p.name}</span>
                  <span className="shrink-0 font-medium tabular-nums">{currency.format(p.revenue)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-chart-1" style={{ width: `${(p.revenue / max) * 100}%` }} />
                  </div>
                  <span className="w-28 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
                    {p.sold} sold · {p.category}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
