/**
 * Demo data for the dashboard. Everything here is made up and generated
 * from a fixed seed, so every visitor sees the same numbers.
 */

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20261218);
const pick = <T,>(list: readonly T[]) => list[Math.floor(rand() * list.length)];
const between = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min;

/** The dashboard pretends "today" is this date. */
export const TODAY = Date.UTC(2026, 11, 15);
const DAY = 86_400_000;

export const categories = ["Kitchen", "Lighting", "Textiles", "Decor", "Furniture"] as const;
export type Category = (typeof categories)[number];

export const orderStatuses = ["Pending", "Paid", "Shipped", "Delivered", "Refunded", "Cancelled"] as const;
export type OrderStatus = (typeof orderStatuses)[number];

export const channels = ["Online store", "Marketplace", "Wholesale"] as const;
export type Channel = (typeof channels)[number];

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: Category;
  price: number;
  stock: number;
  status: "Active" | "Draft" | "Archived";
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  city: string;
  orders: number;
  spent: number;
  joined: string;
  segment: "New" | "Returning" | "VIP";
};

export type OrderLine = {
  productId: string;
  name: string;
  sku: string;
  category: Category;
  price: number;
  qty: number;
};

export type Order = {
  id: string;
  customerId: string;
  customer: string;
  email: string;
  date: string;
  items: number;
  total: number;
  status: OrderStatus;
  channel: Channel;
  payment: "Card" | "PayPal" | "Bank transfer";
  lines: OrderLine[];
};

const productSeeds: [string, Category, number][] = [
  ["Stoneware Pour-Over Set", "Kitchen", 48],
  ["Walnut Serving Board", "Kitchen", 36],
  ["Copper Measuring Cups", "Kitchen", 29],
  ["Linen Apron", "Kitchen", 32],
  ["Cast Iron Skillet 10\"", "Kitchen", 54],
  ["Ceramic Spice Jars (6)", "Kitchen", 42],
  ["Arc Floor Lamp", "Lighting", 189],
  ["Paper Pendant Shade", "Lighting", 64],
  ["Brass Desk Lamp", "Lighting", 118],
  ["Glass Globe Sconce", "Lighting", 96],
  ["Linen Duvet Cover", "Textiles", 148],
  ["Wool Throw Blanket", "Textiles", 89],
  ["Waffle Bath Towels (4)", "Textiles", 58],
  ["Jute Area Rug 5x8", "Textiles", 210],
  ["Velvet Cushion Cover", "Textiles", 27],
  ["Terracotta Vase", "Decor", 39],
  ["Round Oak Mirror", "Decor", 132],
  ["Soy Candle Trio", "Decor", 34],
  ["Woven Storage Basket", "Decor", 45],
  ["Framed Botanical Print", "Decor", 72],
  ["Oak Side Table", "Furniture", 240],
  ["Rattan Lounge Chair", "Furniture", 420],
  ["Floating Wall Shelf", "Furniture", 68],
  ["Linen Bench Cushion", "Furniture", 79],
];

export const products: Product[] = productSeeds.map(([name, category, price], i) => ({
  id: `prd_${(i + 1).toString().padStart(3, "0")}`,
  name,
  sku: `${category.slice(0, 3).toUpperCase()}-${(1000 + i * 37).toString()}`,
  category,
  price,
  stock: rand() < 0.12 ? 0 : between(3, 160),
  status: rand() < 0.1 ? "Draft" : rand() < 0.05 ? "Archived" : "Active",
}));

const firstNames = [
  "Ava", "Liam", "Mia", "Noah", "Zara", "Leo", "Iris", "Kai", "Nora", "Omar",
  "Lena", "Hugo", "Elif", "Ravi", "Sofia", "Theo", "Yuki", "Ines", "Felix", "Maya",
];
const lastNames = [
  "Bennett", "Okafor", "Lindqvist", "Moreau", "Tanaka", "Silva", "Novak", "Haddad",
  "Fischer", "Reyes", "Kowalski", "Park", "Ward", "Costa", "Ahmed", "Larsen",
];
const cities = [
  "Lisbon", "Berlin", "Toronto", "Austin", "Melbourne", "Dublin", "Seoul", "Amsterdam",
  "Denver", "Oslo", "Cape Town", "Vienna",
];

const customerCount = 120;
const usedNames = new Set<string>();
const baseCustomers = Array.from({ length: customerCount }, (_, i) => {
  let name = "";
  do name = `${pick(firstNames)} ${pick(lastNames)}`;
  while (usedNames.has(name));
  usedNames.add(name);
  const [first, last] = name.toLowerCase().split(" ");
  return {
    id: `cus_${(i + 1).toString().padStart(3, "0")}`,
    name,
    email: `${first}.${last}@example.com`,
    city: pick(cities),
    joined: new Date(TODAY - between(2, 720) * DAY).toISOString(),
  };
});

const statusWeights: [OrderStatus, number][] = [
  ["Delivered", 46],
  ["Shipped", 16],
  ["Paid", 14],
  ["Pending", 10],
  ["Refunded", 7],
  ["Cancelled", 7],
];

function weightedStatus(daysAgo: number): OrderStatus {
  // Recent orders are more likely to still be in progress.
  if (daysAgo < 3) return pick(["Pending", "Paid", "Paid", "Shipped"] as const);
  if (daysAgo < 8) return pick(["Paid", "Shipped", "Shipped", "Delivered"] as const);
  const total = statusWeights.reduce((sum, [, w]) => sum + w, 0);
  let roll = rand() * total;
  for (const [status, weight] of statusWeights) {
    if ((roll -= weight) < 0) return status;
  }
  return "Delivered";
}

/** Orders that count as sales: not cancelled and not refunded. */
export const isSale = (o: Pick<Order, "status">) => o.status !== "Cancelled" && o.status !== "Refunded";

export const orders: Order[] = Array.from({ length: 700 }, (_, i) => {
  const daysAgo = Math.floor(Math.pow(rand(), 1.35) * 345);
  const time = TODAY - daysAgo * DAY - between(1, 23) * 3_600_000;
  // Only customers who had already signed up can place this order.
  const eligible = baseCustomers.filter((c) => Date.parse(c.joined) <= time);
  const customer = pick(eligible.length ? eligible : baseCustomers);
  const picked = new Set<Product>();
  const lineCount = between(1, 3);
  while (picked.size < lineCount) picked.add(pick(products));
  const lines: OrderLine[] = [...picked].map((p) => ({
    productId: p.id,
    name: p.name,
    sku: p.sku,
    category: p.category,
    price: p.price,
    qty: p.price > 150 ? 1 : between(1, 2),
  }));
  return {
    id: `HB-${(10900 - i).toString()}`,
    customerId: customer.id,
    customer: customer.name,
    email: customer.email,
    date: new Date(time).toISOString(),
    items: lines.reduce((sum, l) => sum + l.qty, 0),
    total: lines.reduce((sum, l) => sum + l.price * l.qty, 0),
    status: weightedStatus(daysAgo),
    channel: rand() < 0.62 ? "Online store" : rand() < 0.75 ? "Marketplace" : "Wholesale",
    payment: rand() < 0.7 ? "Card" : rand() < 0.7 ? "PayPal" : "Bank transfer",
    lines,
  } satisfies Order;
}).sort((a, b) => b.date.localeCompare(a.date));

const sales = orders.filter(isSale);

const customerTotals = baseCustomers.map((c) => {
  const own = orders.filter((o) => o.customerId === c.id && o.status !== "Cancelled");
  const spent = own.filter(isSale).reduce((sum, o) => sum + o.total, 0);
  return { ...c, orders: own.length, spent };
});
// The top 15% of customers by spend are VIPs.
const vipLine = [...customerTotals].sort((a, b) => b.spent - a.spent)[Math.floor(customerTotals.length * 0.15)].spent;

export const customers: Customer[] = customerTotals.map((c) => ({
  ...c,
  segment: c.spent > vipLine ? "VIP" : c.orders > 1 ? "Returning" : "New",
}));

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Revenue per month: this year from the orders above, last year made up for comparison. */
export const monthlyRevenue = months.map((month, i) => {
  const thisYear = sales
    .filter((o) => new Date(o.date).getUTCMonth() === i)
    .reduce((sum, o) => sum + o.total, 0);
  const lastYear = Math.round(thisYear * (0.72 + rand() * 0.12));
  return { month, thisYear, lastYear };
});

/** Orders per day, by channel, for the 30 days before TODAY. */
export const dailyOrders = Array.from({ length: 30 }, (_, i) => {
  const start = TODAY - (30 - i) * DAY;
  const day = orders.filter((o) => {
    const t = Date.parse(o.date);
    return t >= start && t < start + DAY && o.status !== "Cancelled";
  });
  const count = (channel: Channel) => day.filter((o) => o.channel === channel).length;
  return {
    date: new Date(start).toISOString(),
    label: new Date(start).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }),
    online: count("Online store"),
    marketplace: count("Marketplace"),
    wholesale: count("Wholesale"),
  };
});

/** Sales per category, from the order lines. */
export const salesByCategory = categories.map((category) => ({
  category,
  sales: sales
    .flatMap((o) => o.lines)
    .filter((l) => l.category === category)
    .reduce((sum, l) => sum + l.price * l.qty, 0),
  fill: `var(--color-${category.toLowerCase()})`,
}));

/** Best-selling products by revenue, from the order lines. */
export const topProducts = products
  .map((p) => {
    const lines = sales.flatMap((o) => o.lines).filter((l) => l.productId === p.id);
    const sold = lines.reduce((sum, l) => sum + l.qty, 0);
    return { ...p, sold, revenue: sold * p.price };
  })
  .sort((a, b) => b.revenue - a.revenue)
  .slice(0, 5);

/** Summary numbers for the overview cards (30 days vs the 30 days before). */
export const kpis = (() => {
  const inRange = (from: number, to: number) =>
    orders.filter((o) => {
      const t = Date.parse(o.date);
      return t >= TODAY - from * DAY && t < TODAY - to * DAY && o.status !== "Cancelled";
    });
  const current = inRange(30, 0);
  const previous = inRange(60, 30);
  const revenue = (list: Order[]) => list.filter(isSale).reduce((s, o) => s + o.total, 0);
  const aov = (list: Order[]) => {
    const paid = list.filter(isSale);
    return paid.length ? revenue(list) / paid.length : 0;
  };
  const change = (a: number, b: number) => (b === 0 ? 0 : ((a - b) / b) * 100);
  const newCustomers = customers.filter((c) => Date.parse(c.joined) >= TODAY - 30 * DAY).length;
  const prevNew = customers.filter((c) => {
    const t = Date.parse(c.joined);
    return t >= TODAY - 60 * DAY && t < TODAY - 30 * DAY;
  }).length;
  const item = (value: number, prev: number) => ({ value, previous: prev, change: change(value, prev) });
  return {
    revenue: item(revenue(current), revenue(previous)),
    orders: item(current.length, previous.length),
    aov: item(aov(current), aov(previous)),
    customers: item(newCustomers, prevNew),
  };
})();

/** One point per day for the 30 days before TODAY, for the small charts on the overview cards. */
export const kpiTrend = Array.from({ length: 30 }, (_, i) => {
  const start = TODAY - (30 - i) * DAY;
  const day = orders.filter((o) => {
    const t = Date.parse(o.date);
    return t >= start && t < start + DAY && o.status !== "Cancelled";
  });
  const paid = day.filter(isSale);
  const revenue = paid.reduce((s, o) => s + o.total, 0);
  return {
    date: new Date(start).toISOString(),
    revenue,
    orders: day.length,
    aov: paid.length ? Math.round(revenue / paid.length) : 0,
    customers: customers.filter((c) => {
      const t = Date.parse(c.joined);
      return t >= start && t < start + DAY;
    }).length,
  };
});

/** Goals for the current month, so far. Targets are last month's numbers plus about 10%. */
export const monthGoals = (() => {
  const now = new Date(TODAY);
  const monthStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);
  const lastStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1);
  const daysInMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0)).getUTCDate();
  const daysPassed = Math.round((TODAY - monthStart) / DAY);
  const between = (from: number, to: number) =>
    orders.filter((o) => {
      const t = Date.parse(o.date);
      return t >= from && t < to && o.status !== "Cancelled";
    });
  const joinedBetween = (from: number, to: number) =>
    customers.filter((c) => {
      const t = Date.parse(c.joined);
      return t >= from && t < to;
    }).length;
  const sum = (list: Order[]) => list.filter(isSale).reduce((s, o) => s + o.total, 0);
  const round = (n: number, step: number) => Math.ceil(n / step) * step;
  const thisMonth = between(monthStart, TODAY);
  const lastMonth = between(lastStart, monthStart);
  return {
    month: now.toLocaleDateString("en-US", { month: "long", timeZone: "UTC" }),
    daysPassed,
    daysInMonth,
    items: [
      { key: "revenue", label: "Revenue", value: sum(thisMonth), target: round(sum(lastMonth) * 1.1, 1000), money: true },
      { key: "orders", label: "Orders", value: thisMonth.length, target: round(lastMonth.length * 1.1, 5), money: false },
      {
        key: "customers",
        label: "New customers",
        value: joinedBetween(monthStart, TODAY),
        target: round(joinedBetween(lastStart, monthStart) * 1.1, 1),
        money: false,
      },
    ],
  };
})();

/** Things that need attention, shown in the bell menu and the sidebar. */
export const attention = {
  pendingOrders: orders.filter((o) => o.status === "Pending").length,
  outOfStock: products.filter((p) => p.stock === 0 && p.status === "Active"),
  lowStock: products.filter((p) => p.stock > 0 && p.stock < 10 && p.status === "Active"),
  latestOrder: orders[0],
};
