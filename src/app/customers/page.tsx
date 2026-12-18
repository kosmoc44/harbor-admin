import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { TableSkeleton } from "@/components/table-skeleton";
import { CustomersTable } from "@/components/customers/customers-table";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { customers } from "@/lib/data";
import { currency } from "@/lib/utils";

export const metadata: Metadata = { title: "Customers" };

const buyers = customers.filter((c) => c.orders > 0);
const stats = [
  { label: "Customers", value: customers.length.toString() },
  { label: "VIP customers", value: customers.filter((c) => c.segment === "VIP").length.toString() },
  {
    label: "Average lifetime spend",
    value: currency.format(buyers.reduce((s, c) => s + c.spent, 0) / Math.max(buyers.length, 1)),
  },
];

export default function CustomersPage() {
  return (
    <>
      <PageHeader title="Customers" description="Everyone who has bought from the store, sorted by spend." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="gap-2 py-5">
            <CardHeader>
              <CardDescription>{s.label}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{s.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
      {/* TanStack Table reads the clock in development, so it renders inside Suspense. */}
      <Suspense fallback={<TableSkeleton />}>
        <CustomersTable />
      </Suspense>
    </>
  );
}
