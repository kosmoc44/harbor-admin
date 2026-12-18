import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KpiCards } from "@/components/overview/kpi-cards";
import { RevenueChart } from "@/components/overview/revenue-chart";
import { GoalsCard } from "@/components/overview/goals-card";
import { CategoryChart } from "@/components/overview/category-chart";
import { OrdersChart } from "@/components/overview/orders-chart";
import { RecentOrders } from "@/components/overview/recent-orders";
import { TopProducts } from "@/components/overview/top-products";
import { ExportReport } from "@/components/overview/export-report";
import { PageHeader } from "@/components/page-header";

export default function OverviewPage() {
  return (
    <>
      <PageHeader
        title="Good morning, Jordan"
        description={
          <>
            Here is how Harbor Goods is doing. Numbers cover the 30 days up to{" "}
            <span className="font-medium text-foreground">Dec 15, 2026</span>.
          </>
        }
      >
        <ExportReport />
        <Button size="sm" asChild>
          <Link href="/orders">
            Open orders <ArrowUpRightIcon />
          </Link>
        </Button>
      </PageHeader>
      <div className="grid gap-4">
        <KpiCards />
        <div className="grid gap-4 lg:grid-cols-3">
          <RevenueChart />
          <GoalsCard />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <OrdersChart />
          <CategoryChart />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <TopProducts />
          <RecentOrders />
        </div>
      </div>
    </>
  );
}
