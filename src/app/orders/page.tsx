import { OrdersTable } from "./_sections/orders-table";
import { orders } from "../../data/orders";

export default function OrdersPage() {
  return (
    <div className="flex flex-1 flex-col p-6 gap-7">
      <OrdersTable data={orders} />
    </div>
  );
}
