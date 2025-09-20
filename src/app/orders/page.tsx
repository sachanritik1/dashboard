import { OrdersTable } from "../../components/orders-table";
import { orders } from "./data";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function OrdersPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <Card className="border-0 shadow-none">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-lg">Order List</CardTitle>
          </CardHeader>
        </Card>
        <OrdersTable data={orders} />
      </div>
    </div>
  );
}
