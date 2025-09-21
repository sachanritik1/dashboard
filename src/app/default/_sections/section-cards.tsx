import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";

import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type BadgeVariant = {
  icon: "up" | "down" | null;
  text: string;
};

interface SectionCardProps {
  title: string;
  value: string;
  badge?: BadgeVariant;
  className?: string;
}

export default function SectionCard({
  title,
  value,
  badge,
  className = "",
}: SectionCardProps) {
  return (
    <Card
      className={cn("@container/card p-7 border-none shadow-none", className)}
    >
      <CardContent className="p-0 flex flex-col justify-between h-full gap-2">
        <h2 className="text-xs sm:text-sm font-semibold">{title}</h2>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <CardTitle className="text-lg sm:text-2xl font-semibold tabular-nums">
            {value}
          </CardTitle>

          {badge ? (
            <div className="inline-flex items-center gap-1 text-xs">
              {badge.text}
              {badge.icon === "up" ? (
                <IconTrendingUp className="size-4" />
              ) : badge.icon === "down" ? (
                <IconTrendingDown className="size-4" />
              ) : null}
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

type CardItem = {
  id: string;
  title: string;
  value: string;
  badge: { icon: "up" | "down" | null; text: string };
  class?: string;
};

const cards: CardItem[] = [
  {
    id: "customers",
    title: "Customers",
    value: "3,781",
    badge: { icon: "up", text: "+11.01%" },
    class: "bg-[#E3F5FF] text-black",
  },
  {
    id: "orders",
    title: "Orders",
    value: "1,219",
    badge: { icon: "down", text: "-0.03%" },
  },
  {
    id: "revenue",
    title: "Revenue",
    value: "$695",
    badge: { icon: "up", text: "+15.03%" },
  },
  {
    id: "growth",
    title: "Growth",
    value: "30.1%",
    badge: { icon: "up", text: "+6.08%" },
    class: "bg-[#E5ECF6] text-black",
  },
];

export function SectionCards() {
  return (
    <div className="grid grid-cols-2 gap-7">
      {cards.map((c) => (
        <SectionCard
          key={c.id}
          title={c.title}
          value={c.value}
          badge={c.badge}
          className={c.class}
        />
      ))}
    </div>
  );
}
