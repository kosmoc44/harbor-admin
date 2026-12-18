import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/lib/data";

const variant: Record<OrderStatus, "success" | "warning" | "info" | "destructive" | "secondary"> = {
  Delivered: "success",
  Shipped: "info",
  Paid: "info",
  Pending: "warning",
  Refunded: "secondary",
  Cancelled: "destructive",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant={variant[status]} className="rounded-full">
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </Badge>
  );
}
