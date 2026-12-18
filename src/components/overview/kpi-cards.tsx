import { DollarSignIcon, ShoppingCartIcon, TrendingDownIcon, TrendingUpIcon, UserPlusIcon, ReceiptIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { kpis } from "@/lib/data";
import { cn, currency, currencyCents } from "@/lib/utils";

const items = [
  { label: "Revenue", value: currency.format(kpis.revenue.value), change: kpis.revenue.change, icon: DollarSignIcon },
  { label: "Orders", value: kpis.orders.value.toString(), change: kpis.orders.change, icon: ShoppingCartIcon },
  { label: "Average order", value: currencyCents.format(kpis.aov.value), change: kpis.aov.change, icon: ReceiptIcon },
  { label: "New customers", value: kpis.customers.value.toString(), change: kpis.customers.change, icon: UserPlusIcon },
];

export function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ label, value, change, icon: Icon }) => {
        const up = change >= 0;
        const Trend = up ? TrendingUpIcon : TrendingDownIcon;
        return (
          <Card key={label} className="gap-3">
            <CardHeader>
              <CardDescription className="flex items-center justify-between">
                {label}
                <Icon className="size-4" />
              </CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums">{value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className={cn("inline-flex items-center gap-1 font-medium", up ? "text-success" : "text-destructive")}>
                  <Trend className="size-3.5" />
                  {up ? "+" : ""}
                  {change.toFixed(1)}%
                </span>
                vs previous 30 days
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
