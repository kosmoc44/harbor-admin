import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { TableSkeleton } from "@/components/table-skeleton";
import { ProductsTable } from "@/components/products/products-table";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <>
      <PageHeader title="Products" description="Add, edit and remove products. The form checks every field." />
      {/* TanStack Table reads the clock in development, so it renders inside Suspense. */}
      <Suspense fallback={<TableSkeleton />}>
        <ProductsTable />
      </Suspense>
    </>
  );
}
