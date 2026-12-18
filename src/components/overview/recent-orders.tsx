import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { orders } from "@/lib/data";
import { currency } from "@/lib/utils";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("");

const when = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", timeZone: "UTC" });

export function RecentOrders() {
  return (
    <Card className="gap-0 overflow-hidden pb-0 lg:col-span-2">
      <CardHeader className="pb-4">
        <CardTitle>Recent orders</CardTitle>
        <CardDescription>The latest six orders across all channels</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm" asChild className="text-muted-foreground">
            <Link href="/orders">
              View all <ArrowUpRightIcon />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <div className="overflow-x-auto border-t">
        <table className="w-full text-sm">
          <thead className="bg-muted/30 text-xs text-muted-foreground">
            <tr className="[&>th]:h-9 [&>th]:px-4 [&>th]:text-left [&>th]:font-medium sm:[&>th]:px-6">
              <th>Customer</th>
              <th className="hidden sm:table-cell">Channel</th>
              <th>Status</th>
              <th className="text-right!">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {orders.slice(0, 6).map((o) => (
              <tr key={o.id} className="transition-colors hover:bg-muted/40 [&>td]:px-4 [&>td]:py-3 sm:[&>td]:px-6">
                <td>
                  <Link href={`/orders?q=${o.id}`} className="flex items-center gap-3">
                    <Avatar className="size-8">
                      <AvatarFallback className="text-xs">{initials(o.customer)}</AvatarFallback>
                    </Avatar>
                    <span className="grid min-w-0">
                      <span className="truncate font-medium">{o.customer}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        <span className="font-mono">{o.id}</span> · {when(o.date)}
                      </span>
                    </span>
                  </Link>
                </td>
                <td className="hidden text-muted-foreground sm:table-cell">{o.channel}</td>
                <td>
                  <StatusBadge status={o.status} />
                </td>
                <td className="text-right font-medium tabular-nums">{currency.format(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
