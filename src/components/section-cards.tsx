import SectionCard from "./section-card";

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
