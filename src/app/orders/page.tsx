import { OrdersTable } from "./_sections/orders-table";
import { orders } from "../../data/orders";

export default function OrdersPage() {
  return (
    <div className="flex flex-col gap-7">
      <OrdersTable data={orders} />
    </div>
  );
}
