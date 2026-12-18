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

const customerCount = 64;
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
    joined: new Date(TODAY - between(20, 720) * DAY).toISOString(),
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

export const orders: Order[] = Array.from({ length: 260 }, (_, i) => {
  const customer = pick(baseCustomers);
  const daysAgo = Math.floor(Math.pow(rand(), 1.6) * 330);
  const items = between(1, 5);
  const total = Array.from({ length: items }, () => pick(products).price).reduce((a, b) => a + b, 0);
  return {
    id: `HB-${(10480 - i).toString()}`,
    customerId: customer.id,
    customer: customer.name,
    email: customer.email,
    date: new Date(TODAY - daysAgo * DAY - between(0, 23) * 3_600_000).toISOString(),
    items,
    total,
    status: weightedStatus(daysAgo),
    channel: rand() < 0.62 ? "Online store" : rand() < 0.75 ? "Marketplace" : "Wholesale",
    payment: rand() < 0.7 ? "Card" : rand() < 0.7 ? "PayPal" : "Bank transfer",
  } satisfies Order;
}).sort((a, b) => b.date.localeCompare(a.date));

export const customers: Customer[] = baseCustomers.map((c) => {
  const own = orders.filter((o) => o.customerId === c.id && o.status !== "Cancelled");
  const spent = own.filter((o) => o.status !== "Refunded").reduce((sum, o) => sum + o.total, 0);
  return {
    ...c,
    orders: own.length,
    spent,
    segment: spent > 1400 ? "VIP" : own.length > 1 ? "Returning" : "New",
  };
});

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Revenue per month for this year and last year. */
export const monthlyRevenue = months.map((month, i) => {
  const season = 1 + 0.35 * Math.sin(((i - 2) / 12) * Math.PI * 2) + (i >= 10 ? 0.45 : 0);
  const thisYear = Math.round((18_000 + i * 900) * season + between(-1500, 1500));
  const lastYear = Math.round(thisYear * (0.72 + rand() * 0.12));
  return { month, thisYear, lastYear };
});

/** Orders per day over the last 30 days. */
export const dailyOrders = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(TODAY - (29 - i) * DAY);
  const weekend = [0, 6].includes(date.getUTCDay());
  return {
    date: date.toISOString(),
    label: date.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }),
    online: between(weekend ? 28 : 18, weekend ? 46 : 34),
    marketplace: between(6, 16),
  };
});

export const salesByCategory = categories.map((category, i) => ({
  category,
  sales: [38_400, 29_800, 33_100, 21_600, 44_900][i],
  fill: `var(--color-${category.toLowerCase()})`,
}));

/** Summary numbers for the overview cards (30 days vs the 30 days before). */
export const kpis = (() => {
  const inRange = (from: number, to: number) =>
    orders.filter((o) => {
      const t = Date.parse(o.date);
      return t > TODAY - from * DAY && t <= TODAY - to * DAY && o.status !== "Cancelled";
    });
  const current = inRange(30, -1);
  const previous = inRange(60, 30);
  const sum = (list: Order[]) => list.reduce((s, o) => s + o.total, 0);
  const change = (a: number, b: number) => (b === 0 ? 0 : ((a - b) / b) * 100);
  const aov = (list: Order[]) => (list.length ? sum(list) / list.length : 0);
  const newCustomers = customers.filter((c) => Date.parse(c.joined) > TODAY - 30 * DAY).length;
  const prevNew = customers.filter((c) => {
    const t = Date.parse(c.joined);
    return t > TODAY - 60 * DAY && t <= TODAY - 30 * DAY;
  }).length;
  return {
    revenue: { value: sum(current), change: change(sum(current), sum(previous)) },
    orders: { value: current.length, change: change(current.length, previous.length) },
    aov: { value: aov(current), change: change(aov(current), aov(previous)) },
    customers: { value: newCustomers, change: change(newCustomers, prevNew) },
  };
})();
