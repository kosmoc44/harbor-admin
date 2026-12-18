import { KpiCards } from "@/components/overview/kpi-cards";
import { RevenueChart } from "@/components/overview/revenue-chart";
import { CategoryChart } from "@/components/overview/category-chart";
import { OrdersChart } from "@/components/overview/orders-chart";
import { RecentOrders } from "@/components/overview/recent-orders";
import { TopProducts } from "@/components/overview/top-products";
import { PageHeader } from "@/components/page-header";

export default function OverviewPage() {
  return (
    <>
      <PageHeader title="Good morning, Jordan" description="Here is how Harbor Goods is doing. Data runs to Dec 15, 2026." />
      <div className="grid gap-4">
        <KpiCards />
        <div className="grid gap-4 lg:grid-cols-3">
          <RevenueChart />
          <CategoryChart />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <OrdersChart />
          <TopProducts />
        </div>
        <RecentOrders />
      </div>
    </>
  );
}
