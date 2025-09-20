import { OrdersTable } from "../../components/orders-table";
import { orders } from "./data";

export default function OrdersPage() {
  return (
    <div className="flex flex-1 flex-col p-6 gap-7">
      <OrdersTable data={orders} />
    </div>
  );
}
