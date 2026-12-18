"use client";

import { DownloadIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { kpiTrend } from "@/lib/data";

/** Downloads the last 30 days, one row per day, as a CSV file. */
export function ExportReport() {
  const download = () => {
    const header = "Date,Orders,Revenue,Average order,New customers";
    const rows = kpiTrend.map((d) => [d.date.slice(0, 10), d.orders, d.revenue, d.aov, d.customers].join(","));
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    Object.assign(document.createElement("a"), { href: url, download: "harbor-last-30-days.csv" }).click();
    URL.revokeObjectURL(url);
    toast.success("Report downloaded", { description: "30 days, one row per day" });
  };
  return (
    <Button variant="outline" size="sm" onClick={download}>
      <DownloadIcon /> Export
    </Button>
  );
}
