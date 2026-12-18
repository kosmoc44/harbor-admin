"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, SortableHeader, inList } from "@/components/data-table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { customers, type Customer } from "@/lib/data";
import { currency, formatDate } from "@/lib/utils";

const segmentVariant = { VIP: "info", Returning: "success", New: "secondary" } as const;
const cities = Array.from(new Set(customers.map((c) => c.city))).sort();

const columns: ColumnDef<Customer>[] = [
  {
    accessorKey: "name",
    meta: { label: "Customer" },
    header: ({ column }) => <SortableHeader column={column} title="Customer" />,
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <Avatar className="size-8">
          <AvatarFallback>
            {row.original.name
              .split(" ")
              .map((p) => p[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="grid">
          <span className="font-medium">{row.original.name}</span>
          <span className="text-xs text-muted-foreground">{row.original.email}</span>
        </div>
      </div>
    ),
    enableHiding: false,
  },
  {
    accessorKey: "segment",
    meta: { label: "Segment" },
    header: "Segment",
    cell: ({ row }) => <Badge variant={segmentVariant[row.original.segment]}>{row.original.segment}</Badge>,
    filterFn: inList,
  },
  { accessorKey: "city", meta: { label: "City", hideOnPhone: true }, header: ({ column }) => <SortableHeader column={column} title="City" />, filterFn: inList },
  {
    accessorKey: "joined",
    meta: { label: "Joined", hideOnPhone: true },
    header: ({ column }) => <SortableHeader column={column} title="Joined" />,
    cell: ({ row }) => formatDate(row.original.joined),
    enableGlobalFilter: false,
  },
  {
    accessorKey: "orders",
    meta: { label: "Orders", hideOnPhone: true },
    header: ({ column }) => <SortableHeader column={column} title="Orders" />,
    cell: ({ row }) => <span className="tabular-nums">{row.original.orders}</span>,
    enableGlobalFilter: false,
  },
  {
    accessorKey: "spent",
    meta: { label: "Total spent" },
    header: ({ column }) => (
      <div className="text-right">
        <SortableHeader column={column} title="Total spent" className="mr-[-0.75rem] ml-0" />
      </div>
    ),
    cell: ({ row }) => <div className="text-right font-medium tabular-nums">{currency.format(row.original.spent)}</div>,
    enableGlobalFilter: false,
  },
];

export function CustomersTable() {
  return (
    <DataTable
      columns={columns}
      data={customers}
      searchPlaceholder="Search by name, email or city"
      facets={[
        { columnId: "segment", title: "Segment", options: ["VIP", "Returning", "New"] },
        { columnId: "city", title: "City", options: cities },
      ]}
      initialSorting={[{ id: "spent", desc: true }]}
    />
  );
}
