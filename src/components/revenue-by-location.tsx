"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function RevenueByLocation() {
  const items: Array<[string, string]> = [
    ["New York", "72K"],
    ["San Francisco", "39K"],
    ["Sydney", "25K"],
    ["Singapore", "61K"],
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Revenue by Location</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md border bg-muted/40">
            <Image
              src="/globe.svg"
              alt="World map"
              fill
              className="object-contain p-4 opacity-90"
              priority
            />
          </div>
          <dl className="space-y-3 text-sm">
            {items.map(([city, value]) => (
              <div key={city} className="flex items-center justify-between">
                <dt className="text-muted-foreground">{city}</dt>
                <dd className="font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </CardContent>
    </Card>
  );
}
