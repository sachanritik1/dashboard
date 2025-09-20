import { ChartAreaInteractive } from "../../components/chart-area-interactive";
import { SectionCards } from "../../components/section-cards";
import { RevenueByLocation } from "../../components/revenue-by-location";
import { TopProductsTable } from "../../components/top-products";
import { TotalSalesDonut } from "../../components/total-sales-donut";
import { ProjectionsActualsCard } from "../../components/projections-actuals";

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
