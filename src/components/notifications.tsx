"use client";

import * as React from "react";
import Link from "next/link";
import { BellIcon, ClockIcon, PackageXIcon, ShoppingBagIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { attention } from "@/lib/data";
import { cn, currency } from "@/lib/utils";

const items = [
  {
    id: "latest",
    icon: ShoppingBagIcon,
    tone: "bg-chart-1/12 text-chart-1",
    title: `New order ${attention.latestOrder.id}`,
    text: `${attention.latestOrder.customer} · ${currency.format(attention.latestOrder.total)}`,
    href: `/orders?q=${attention.latestOrder.id}`,
  },
  {
    id: "stock",
    icon: PackageXIcon,
    tone: "bg-destructive/12 text-destructive",
    title: `${attention.outOfStock.length} products out of stock`,
    text: attention.outOfStock.map((p) => p.name).join(", "),
    href: "/products",
  },
  {
    id: "pending",
    icon: ClockIcon,
    tone: "bg-warning/15 text-warning",
    title: `${attention.pendingOrders} orders wait for payment`,
    text: "Follow up or cancel them",
    href: "/orders",
  },
];

export function Notifications() {
  const [read, setRead] = React.useState(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={read ? "Notifications" : `Notifications, ${items.length} unread`} className="relative">
          <BellIcon />
          {!read && (
            <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive ring-2 ring-background" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b px-3 py-2.5">
          <p className="text-sm font-semibold">Notifications</p>
          <button
            type="button"
            onClick={() => setRead(true)}
            disabled={read}
            className="text-xs text-muted-foreground hover:text-foreground disabled:opacity-50"
          >
            Mark all as read
          </button>
        </div>
        <div className="p-1">
          {items.map(({ id, icon: Icon, tone, title, text, href }) => (
            <DropdownMenuItem key={id} asChild className="items-start gap-3 p-2">
              <Link href={href}>
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-md", tone)}>
                  <Icon className="size-4" />
                </span>
                <span className="grid min-w-0 gap-0.5">
                  <span className="text-sm font-medium">{title}</span>
                  <span className="line-clamp-2 text-xs text-muted-foreground">{text}</span>
                </span>
                {!read && <span className="mt-1.5 ml-auto size-1.5 shrink-0 rounded-full bg-chart-1" />}
              </Link>
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
