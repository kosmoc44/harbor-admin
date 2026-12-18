"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontalIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";
import { DataTable, SortableHeader, inList } from "@/components/data-table";
import { ProductDialog, type ProductInput } from "@/components/products/product-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { categories, products as seed, type Product } from "@/lib/data";
import { currencyCents } from "@/lib/utils";

const statusVariant = { Active: "success", Draft: "warning", Archived: "secondary" } as const;

function StockCell({ stock }: { stock: number }) {
  if (stock === 0) return <Badge variant="destructive">Out of stock</Badge>;
  if (stock < 10)
    return (
      <span className="flex items-center gap-2 tabular-nums">
        {stock} <Badge variant="warning">Low</Badge>
      </span>
    );
  return <span className="tabular-nums">{stock}</span>;
}

export function ProductsTable() {
  const [data, setData] = React.useState<Product[]>(seed);
  const [editing, setEditing] = React.useState<Product | null>(null);
  const [formOpen, setFormOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState<Product | null>(null);
  const nextId = React.useRef(seed.length + 1);

  const skuTaken = (sku: string, exceptId?: string) => data.some((p) => p.sku === sku && p.id !== exceptId);

  const save = (values: ProductInput) => {
    const { description: _description, ...fields } = values;
    void _description;
    if (editing) {
      setData((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...fields } : p)));
      toast.success(`Saved “${values.name}”`);
    } else {
      const id = `prd_${(nextId.current++).toString().padStart(3, "0")}`;
      setData((prev) => [{ id, ...fields }, ...prev]);
      toast.success(`Added “${values.name}”`);
    }
  };

  const columns = React.useMemo<ColumnDef<Product>[]>(
    () => [
      {
        accessorKey: "name",
        meta: { label: "Product" },
        header: ({ column }) => <SortableHeader column={column} title="Product" />,
        cell: ({ row }) => (
          <div className="grid">
            <span className="font-medium">{row.original.name}</span>
            <span className="font-mono text-xs text-muted-foreground">{row.original.sku}</span>
          </div>
        ),
        enableHiding: false,
      },
      { accessorKey: "sku", meta: { label: "SKU" }, header: "SKU" },
      {
        accessorKey: "category",
        meta: { label: "Category", hideOnPhone: true },
        header: ({ column }) => <SortableHeader column={column} title="Category" />,
        filterFn: inList,
      },
      {
        accessorKey: "status",
        meta: { label: "Status" },
        header: "Status",
        cell: ({ row }) => <Badge variant={statusVariant[row.original.status]}>{row.original.status}</Badge>,
        filterFn: inList,
      },
      {
        accessorKey: "stock",
        meta: { label: "Stock", hideOnPhone: true },
        header: ({ column }) => <SortableHeader column={column} title="Stock" />,
        cell: ({ row }) => <StockCell stock={row.original.stock} />,
        enableGlobalFilter: false,
      },
      {
        accessorKey: "price",
        meta: { label: "Price" },
        header: ({ column }) => (
          <div className="text-right">
            <SortableHeader column={column} title="Price" className="mr-[-0.75rem] ml-0" />
          </div>
        ),
        cell: ({ row }) => <div className="text-right tabular-nums">{currencyCents.format(row.original.price)}</div>,
        enableGlobalFilter: false,
      },
      {
        id: "actions",
        enableHiding: false,
        size: 40,
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.original.name}`}>
                <MoreHorizontalIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onSelect={() => {
                  setEditing(row.original);
                  setFormOpen(true);
                }}
              >
                <PencilIcon /> Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => setDeleting(row.original)}>
                <Trash2Icon /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    [],
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        searchPlaceholder="Search by name or SKU"
        facets={[
          { columnId: "category", title: "Category", options: categories },
          { columnId: "status", title: "Status", options: ["Active", "Draft", "Archived"] },
        ]}
        initialVisibility={{ sku: false }}
        onRowClick={(p) => {
          setEditing(p);
          setFormOpen(true);
        }}
        toolbar={
          <Button
            size="sm"
            className="h-9"
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          >
            <PlusIcon /> Add product
          </Button>
        }
      />
      <ProductDialog open={formOpen} onOpenChange={setFormOpen} product={editing} skuTaken={skuTaken} onSubmit={save} />
      <Dialog open={deleting !== null} onOpenChange={(v) => !v && setDeleting(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete this product?</DialogTitle>
            <DialogDescription>
              “{deleting?.name}” will be removed from the list. This demo keeps data in memory, so a page reload brings it
              back.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (!deleting) return;
                setData((prev) => prev.filter((p) => p.id !== deleting.id));
                toast.success(`Deleted “${deleting.name}”`);
                setDeleting(null);
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
