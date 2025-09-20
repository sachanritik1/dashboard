import { RevenueChart } from "./_sections/revenue-chart";
import { SectionCards } from "./_sections/section-cards";
import { RevenueByLocation } from "./_sections/revenue-by-location";
import { TopProductsTable } from "./_sections/top-products";
import { TotalSalesDonut } from "./_sections/total-sales-donut";
import { ProjectionsActualsCard } from "./_sections/projections-actuals";

export default function Page() {
  return (
    <div className="flex flex-col gap-7">
      <h2>eCommerce</h2>
      {/* KPI row + small chart */}
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-7">
        <SectionCards />
        <ProjectionsActualsCard />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
        <div className="md:col-span-8">
          <RevenueChart />
        </div>
        <div className="md:col-span-4">
          <RevenueByLocation />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
        <div className="md:col-span-8">
          <TopProductsTable />
        </div>
        <div className="md:col-span-4">
          <TotalSalesDonut />
        </div>
      </div>
    </div>
  );
}
