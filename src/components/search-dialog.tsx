"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { BoxIcon, CornerDownLeftIcon, FileTextIcon, SearchIcon, ShoppingBagIcon, UserIcon } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Button } from "@/components/ui/button";
import { cn, currency } from "@/lib/utils";
import { customers, orders, products } from "@/lib/data";
import { pages } from "@/components/nav";

type Result = { id: string; group: string; label: string; hint?: string; href: string; icon: React.ElementType };

function search(query: string): Result[] {
  const q = query.trim().toLowerCase();
  const pageResults: Result[] = pages
    .filter((p) => !q || p.label.toLowerCase().includes(q))
    .map((p) => ({ id: p.href, group: "Pages", label: p.label, href: p.href, icon: FileTextIcon }));
  if (!q) return pageResults;

  const orderResults: Result[] = orders
    .filter((o) => o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q))
    .slice(0, 4)
    .map((o) => ({
      id: o.id,
      group: "Orders",
      label: `${o.id} · ${o.customer}`,
      hint: currency.format(o.total),
      href: `/orders?q=${encodeURIComponent(o.id)}`,
      icon: ShoppingBagIcon,
    }));
  const customerResults: Result[] = customers
    .filter((c) => c.name.toLowerCase().includes(q) || c.email.includes(q))
    .slice(0, 4)
    .map((c) => ({
      id: c.id,
      group: "Customers",
      label: c.name,
      hint: c.city,
      href: `/customers?q=${encodeURIComponent(c.name)}`,
      icon: UserIcon,
    }));
  const productResults: Result[] = products
    .filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q))
    .slice(0, 4)
    .map((p) => ({
      id: p.id,
      group: "Products",
      label: p.name,
      hint: p.sku,
      href: `/products?q=${encodeURIComponent(p.name)}`,
      icon: BoxIcon,
    }));
  return [...pageResults, ...orderResults, ...customerResults, ...productResults];
}

/** A quick search over pages, orders, customers and products. Opens with Ctrl+K or ⌘K. */
export function SearchDialog() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const results = React.useMemo(() => search(query), [query]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (result: Result | undefined) => {
    if (!result) return;
    setOpen(false);
    router.push(result.href);
  };

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setQuery("");
      setActive(0);
    }
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Trigger asChild>
        <Button
          variant="outline"
          size="sm"
          aria-label="Search"
          className="h-8 w-8 justify-start px-0 text-muted-foreground sm:w-56 sm:px-2.5 max-sm:justify-center"
        >
          <SearchIcon />
          <span className="hidden sm:inline">Search…</span>
          <kbd className="ml-auto hidden rounded border bg-muted px-1.5 font-mono text-[10px] font-medium sm:inline">
            Ctrl K
          </kbd>
        </Button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="fixed top-[12vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-2xl data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).querySelector("input")?.focus();
          }}
        >
          <DialogPrimitive.Title className="sr-only">Search</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Search pages, orders, customers and products
          </DialogPrimitive.Description>
          <div className="flex items-center gap-2 border-b px-3">
            <SearchIcon className="size-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActive((i) => Math.min(i + 1, results.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((i) => Math.max(i - 1, 0));
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  go(results[active]);
                }
              }}
              placeholder="Search orders, customers, products…"
              aria-label="Search"
              className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded border bg-muted px-1.5 font-mono text-[10px] text-muted-foreground">Esc</kbd>
          </div>
          <div className="scrollbar-thin max-h-80 overflow-y-auto p-1.5" role="listbox" aria-label="Results">
            {results.length === 0 && (
              <p className="py-10 text-center text-sm text-muted-foreground">Nothing found for “{query}”.</p>
            )}
            {results.map((r, i) => {
              const header = i === 0 || results[i - 1].group !== r.group ? r.group : null;
              const Icon = r.icon;
              return (
                <React.Fragment key={r.group + r.id}>
                  {header && <p className="px-2 pt-2 pb-1 text-xs font-medium text-muted-foreground">{header}</p>}
                  <button
                    type="button"
                    role="option"
                    aria-selected={i === active}
                    onMouseMove={() => setActive(i)}
                    onClick={() => go(r)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm",
                      i === active && "bg-accent text-accent-foreground",
                    )}
                  >
                    <Icon className="size-4 text-muted-foreground" />
                    <span className="truncate">{r.label}</span>
                    {r.hint && <span className="ml-auto shrink-0 text-xs text-muted-foreground tabular-nums">{r.hint}</span>}
                    {i === active && !r.hint && <CornerDownLeftIcon className="ml-auto size-3.5 text-muted-foreground" />}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
