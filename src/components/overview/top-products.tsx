import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { products } from "@/lib/data";
import { currency } from "@/lib/utils";

// Units sold are derived from the product price so the list stays stable.
const top = products
  .filter((p) => p.status === "Active")
  .map((p, i) => ({ ...p, sold: Math.round(4200 / Math.sqrt(p.price)) + ((i * 7) % 23) }))
  .sort((a, b) => b.sold * b.price - a.sold * a.price)
  .slice(0, 5);

const max = top[0].sold * top[0].price;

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
            const revenue = p.sold * p.price;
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
