import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { TableSkeleton } from "@/components/table-skeleton";
import { OrdersTable } from "@/components/orders/orders-table";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  return (
    <>
      <PageHeader title="Orders" description="Search, sort and filter every order. Click a row to see its details." />
      {/* TanStack Table reads the clock in development, so it renders inside Suspense. */}
      <Suspense fallback={<TableSkeleton />}>
        <OrdersTable />
      </Suspense>
    </>
  );
}
