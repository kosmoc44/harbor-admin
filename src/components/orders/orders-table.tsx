"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DownloadIcon, EyeIcon, MoreHorizontalIcon, TruckIcon, UndoIcon } from "lucide-react";
import { toast } from "sonner";
import { DataTable, SortableHeader, inList } from "@/components/data-table";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OrderSheet } from "@/components/orders/order-sheet";
import { channels, orderStatuses, orders as seed, type Order, type OrderStatus } from "@/lib/data";
import { currency, formatDate } from "@/lib/utils";

function exportCsv(rows: Order[]) {
  const header = ["Order", "Customer", "Email", "Date", "Items", "Total", "Status", "Channel", "Payment"];
  const lines = rows.map((o) =>
    [o.id, o.customer, o.email, o.date.slice(0, 10), o.items, o.total, o.status, o.channel, o.payment]
      .map((v) => `"${String(v).replaceAll('"', '""')}"`)
      .join(","),
  );
  const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: "orders.csv" });
  a.click();
  URL.revokeObjectURL(url);
}

export function OrdersTable() {
  const [data, setData] = React.useState<Order[]>(seed);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const open = data.find((o) => o.id === openId) ?? null;

  const setStatus = React.useCallback((id: string, status: OrderStatus) => {
    setData((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    toast.success(`Order ${id} marked as ${status.toLowerCase()}`);
  }, []);

  const columns = React.useMemo<ColumnDef<Order>[]>(
    () => [
      {
        id: "select",
        meta: { hideOnPhone: true },
        header: ({ table }) => (
          <Checkbox
            aria-label="Select all on this page"
            checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
            onCheckedChange={(v) => table.toggleAllPageRowsSelected(Boolean(v))}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            aria-label={`Select order ${row.original.id}`}
            checked={row.getIsSelected()}
            onCheckedChange={(v) => row.toggleSelected(Boolean(v))}
          />
        ),
        enableSorting: false,
        enableHiding: false,
        size: 36,
      },
      {
        accessorKey: "id",
        meta: { label: "Order" },
        header: ({ column }) => <SortableHeader column={column} title="Order" />,
        cell: ({ row }) => <span className="font-mono text-xs font-medium">{row.original.id}</span>,
        enableHiding: false,
      },
      {
        accessorKey: "customer",
        meta: { label: "Customer" },
        header: ({ column }) => <SortableHeader column={column} title="Customer" />,
        cell: ({ row }) => (
          <div className="grid">
            <span className="font-medium">{row.original.customer}</span>
            <span className="text-xs text-muted-foreground">{row.original.email}</span>
          </div>
        ),
      },
      {
        accessorKey: "date",
        meta: { label: "Date", hideOnPhone: true },
        header: ({ column }) => <SortableHeader column={column} title="Date" />,
        cell: ({ row }) => formatDate(row.original.date),
        enableGlobalFilter: false,
      },
      {
        accessorKey: "status",
        meta: { label: "Status" },
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
        filterFn: inList,
      },
      {
        accessorKey: "channel",
        meta: { label: "Channel", hideOnPhone: true },
        header: "Channel",
        filterFn: inList,
      },
      {
        accessorKey: "payment",
        meta: { label: "Payment" },
        header: "Payment",
      },
      {
        accessorKey: "items",
        meta: { label: "Items", hideOnPhone: true },
        header: ({ column }) => <SortableHeader column={column} title="Items" />,
        cell: ({ row }) => <span className="tabular-nums">{row.original.items}</span>,
        enableGlobalFilter: false,
      },
      {
        accessorKey: "total",
        meta: { label: "Total" },
        header: ({ column }) => (
          <div className="text-right">
            <SortableHeader column={column} title="Total" className="mr-[-0.75rem] ml-0" />
          </div>
        ),
        cell: ({ row }) => <div className="text-right font-medium tabular-nums">{currency.format(row.original.total)}</div>,
        enableGlobalFilter: false,
      },
      {
        id: "actions",
        meta: { hideOnPhone: true },
        enableHiding: false,
        size: 40,
        cell: ({ row }) => {
          const o = row.original;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${o.id}`}>
                  <MoreHorizontalIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => setOpenId(o.id)}>
                  <EyeIcon /> View details
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={!["Paid", "Pending"].includes(o.status)}
                  onSelect={() => setStatus(o.id, "Shipped")}
                >
                  <TruckIcon /> Mark as shipped
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  disabled={["Refunded", "Cancelled", "Pending"].includes(o.status)}
                  onSelect={() => setStatus(o.id, "Refunded")}
                >
                  <UndoIcon /> Refund
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [setStatus],
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        searchPlaceholder="Search by order, name or email"
        facets={[
          { columnId: "status", title: "Status", options: orderStatuses },
          { columnId: "channel", title: "Channel", options: channels },
        ]}
        initialSorting={[{ id: "date", desc: true }]}
        initialVisibility={{ payment: false }}
        onRowClick={(o) => setOpenId(o.id)}
        toolbar={
          <Button variant="outline" size="sm" className="h-9" onClick={() => exportCsv(data)}>
            <DownloadIcon /> <span className="hidden md:inline">Export</span>
          </Button>
        }
      />
      <OrderSheet order={open} onOpenChange={(v) => !v && setOpenId(null)} onStatusChange={setStatus} />
    </>
  );
}
