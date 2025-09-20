import { ChartAreaInteractive } from "./_sections/chart-area-interactive";
import { SectionCards } from "./_sections/section-cards";
import { RevenueByLocation } from "./_sections/revenue-by-location";
import { TopProductsTable } from "./_sections/top-products";
import { TotalSalesDonut } from "../../../total-sales-donut";
import { ProjectionsActualsCard } from "./_sections/projections-actuals";

export default function Page() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main grid flex-1 grid-cols-1 gap-4 py-4 md:gap-6 md:py-6">
        {/* Main content */}

        <div className="px-7 col-span-1 flex flex-col gap-7">
          <h2>eCommerce</h2>
          {/* KPI row + small chart */}
          <div className=" grid grid-cols-2 gap-7">
            <SectionCards />
            <ProjectionsActualsCard />
          </div>
          <div className=" grid grid-cols-12 gap-7">
            <div className="col-span-8">
              <ChartAreaInteractive />
            </div>
            <div className="col-span-4">
              <RevenueByLocation />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-7 ">
            <div className="col-span-8">
              <TopProductsTable />
            </div>
            <div className="col-span-4">
              <TotalSalesDonut />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
