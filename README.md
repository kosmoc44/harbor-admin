# Harbor Admin

An admin dashboard for **Harbor Goods**, a made-up online home goods store.
It is a front-end demo: all data is generated in the browser from a fixed seed, so there is no backend and nothing is saved.

## Features

- **Overview** with KPI cards, a revenue area chart (this year vs last year), sales by category, orders per day with a 7/14/30 day switch, top products and recent orders.
- **Orders** table with search, sorting, status and channel filters, row selection, column visibility, pagination, CSV export, a details panel and status changes.
- **Products** table with add, edit and delete. The product form is validated with Zod (name length, SKU format, unique SKU, price and stock rules).
- **Customers** table with segment and city filters and summary cards.
- **Settings** with validated profile and store forms and notification switches.
- Light, dark and system themes.
- Responsive layout: sidebar on desktop, slide-out menu on phones.
- Accessible building blocks from Radix UI: keyboard support, focus states and labels.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) and React, written in TypeScript
- [Tailwind CSS](https://tailwindcss.com) with components in the style of [shadcn/ui](https://ui.shadcn.com), built on [Radix UI](https://www.radix-ui.com)
- [TanStack Table](https://tanstack.com/table) for the data tables
- [Recharts](https://recharts.org) for the charts
- [React Hook Form](https://react-hook-form.com) and [Zod](https://zod.dev) for forms and validation
- [next-themes](https://github.com/pacocoursey/next-themes) and [Sonner](https://sonner.emilkowal.ski) for theming and toasts

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Project structure

```
src/
  app/                 routes: overview, orders, products, customers, settings
  components/
    ui/                base components (button, card, table, dialog, select…)
    overview/          charts and cards for the overview page
    orders/ products/ customers/ settings/
    data-table.tsx     reusable table with search, filters and pagination
  lib/
    data.ts            seeded demo data
    utils.ts           helpers and number formatting
```

## Note

Harbor Goods, its products, customers and orders are fictional. Email addresses use the reserved `example.com` domain.
