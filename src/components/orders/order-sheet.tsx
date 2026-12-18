"use client";

import { products, orderStatuses, type Order, type OrderStatus } from "@/lib/data";
import { currency, formatDate } from "@/lib/utils";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/status-badge";

/** Builds a stable list of line items for an order from its id. */
function lineItems(order: Order) {
  const seed = Number(order.id.replace(/\D/g, ""));
  const lines = Array.from({ length: Math.min(order.items, 3) }, (_, i) => products[(seed * (i + 3)) % products.length]);
  const subtotal = lines.reduce((s, p) => s + p.price, 0);
  const scale = order.total / subtotal;
  const result = lines.map((p, i) => {
    const qty = i === 0 ? order.items - (lines.length - 1) : 1;
    return { ...p, qty, amount: Math.round(p.price * scale * qty) };
  });
  // Make the lines add up to the order total exactly.
  const rest = result.slice(1).reduce((s, l) => s + l.amount, 0);
  result[0].amount = order.total - rest;
  return result;
}

export function OrderSheet({
  order,
  onOpenChange,
  onStatusChange,
}: {
  order: Order | null;
  onOpenChange: (open: boolean) => void;
  onStatusChange: (id: string, status: OrderStatus) => void;
}) {
  const items = order ? lineItems(order) : [];
  const shipping = order && order.total < 100 ? 8 : 0;

  return (
    <Sheet open={order !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        {order && (
          <>
            <SheetHeader className="pr-10">
              <SheetTitle className="flex items-center gap-2 font-mono">
                {order.id} <StatusBadge status={order.status} />
              </SheetTitle>
              <SheetDescription>
                Placed on {formatDate(order.date)} via {order.channel.toLowerCase()}
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 px-4 pb-6">
              <section className="grid gap-1 text-sm">
                <h3 className="mb-1 font-medium">Customer</h3>
                <p>{order.customer}</p>
                <p className="text-muted-foreground">{order.email}</p>
                <p className="text-muted-foreground">Paid by {order.payment.toLowerCase()}</p>
              </section>
              <Separator />
              <section className="grid gap-3 text-sm">
                <h3 className="font-medium">Items</h3>
                {items.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-4">
                    <div>
                      <p>{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.sku} · qty {item.qty}
                      </p>
                    </div>
                    <span className="tabular-nums">{currency.format(item.amount)}</span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="tabular-nums">{shipping ? currency.format(shipping) : "Free"}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span className="tabular-nums">{currency.format(order.total + shipping)}</span>
                </div>
              </section>
              <Separator />
              <section className="grid gap-2">
                <Label htmlFor="order-status">Change status</Label>
                <Select value={order.status} onValueChange={(v) => onStatusChange(order.id, v as OrderStatus)}>
                  <SelectTrigger id="order-status" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {orderStatuses.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </section>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
