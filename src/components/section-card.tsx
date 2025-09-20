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
    <Card className="@container/card">
      <CardContent>
        <CardDescription>{title}</CardDescription>
        <div className="flex items-center gap-2">
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {value}
          </CardTitle>
          {badge ? (
            <div className="inline-flex items-center gap-1 text-sm">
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
