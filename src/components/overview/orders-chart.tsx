"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { dailyOrders } from "@/lib/data";

const config = {
  online: { label: "Online store", color: "var(--chart-1)" },
  marketplace: { label: "Marketplace", color: "var(--chart-2)" },
  wholesale: { label: "Wholesale", color: "var(--chart-3)" },
} satisfies ChartConfig;

export function OrdersChart() {
  const [range, setRange] = React.useState("30");
  const data = dailyOrders.slice(-Number(range));
  const total = data.reduce((s, d) => s + d.online + d.marketplace + d.wholesale, 0);

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Orders per day</CardTitle>
        <CardDescription>{total} orders in the last {range} days</CardDescription>
        <CardAction>
          <Tabs value={range} onValueChange={setRange}>
            <TabsList>
              <TabsTrigger value="7">7 days</TabsTrigger>
              <TabsTrigger value="14">14 days</TabsTrigger>
              <TabsTrigger value="30">30 days</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-64">
          <BarChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={16} />
            <YAxis tickLine={false} axisLine={false} width={32} allowDecimals={false} />
            <Tooltip content={<ChartTooltipContent />} />
            <Bar dataKey="online" stackId="a" fill="var(--color-online)" />
            <Bar dataKey="marketplace" stackId="a" fill="var(--color-marketplace)" />
            <Bar dataKey="wholesale" stackId="a" fill="var(--color-wholesale)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
        <ChartLegend config={config} />
      </CardContent>
    </Card>
  );
}
