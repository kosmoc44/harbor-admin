import { BoxIcon, LayoutDashboardIcon, SettingsIcon, ShoppingBagIcon, UsersIcon, type LucideIcon } from "lucide-react";
import { attention } from "@/lib/data";

export type NavItem = { href: string; label: string; icon: LucideIcon; badge?: number };

/** Sidebar groups. The badge on Orders counts orders that still wait for payment. */
export const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "Store",
    items: [
      { href: "/", label: "Overview", icon: LayoutDashboardIcon },
      { href: "/orders", label: "Orders", icon: ShoppingBagIcon, badge: attention.pendingOrders },
      { href: "/products", label: "Products", icon: BoxIcon },
      { href: "/customers", label: "Customers", icon: UsersIcon },
    ],
  },
  { label: "Account", items: [{ href: "/settings", label: "Settings", icon: SettingsIcon }] },
];

export const pages = navGroups.flatMap((g) => g.items);
