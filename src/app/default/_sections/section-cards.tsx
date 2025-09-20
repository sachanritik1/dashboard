import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

type BadgeVariant = {
  icon: "up" | "down" | null;
  text: string;
};

interface SectionCardProps {
  title: string;
  value: string;
  badge?: BadgeVariant;
}

export default function SectionCard({ title, value, badge }: SectionCardProps) {
  return (
    <Card className="@container/card py-7 flex flex-col justify-center items-center">
      <CardContent className="px-7">
        <CardDescription>{title}</CardDescription>
        <div className="flex items-center gap-2 ">
          <CardTitle className="text-2xl font-semibold tabular-nums">
            {value}
          </CardTitle>
          {badge ? (
            <div className="inline-flex items-center gap-1 text-xs">
              {badge.icon === "up" ? (
                <IconTrendingUp className="size-4" />
              ) : badge.icon === "down" ? (
                <IconTrendingDown className="size-4" />
              ) : null}
              {badge.text}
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
};

const cards: CardItem[] = [
  {
    id: "customers",
    title: "Customers",
    value: "3,781",
    badge: { icon: "up", text: "+11.01%" },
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
        />
      ))}
    </div>
  );
}
