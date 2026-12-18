import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { orders } from "@/lib/data";
import { currency } from "@/lib/utils";

export function RecentOrders() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent orders</CardTitle>
        <CardDescription>The latest six orders</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/orders">
              View all <ArrowRightIcon />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-4">
          {orders.slice(0, 6).map((o) => (
            <li key={o.id} className="flex items-center gap-3">
              <Avatar className="size-9">
                <AvatarFallback>
                  {o.customer
                    .split(" ")
                    .map((p) => p[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{o.customer}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {o.id} · {o.items} {o.items === 1 ? "item" : "items"}
                </p>
              </div>
              <div className="grid justify-items-end gap-1">
                <span className="text-sm font-medium tabular-nums">{currency.format(o.total)}</span>
                <StatusBadge status={o.status} />
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
