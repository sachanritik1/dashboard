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
        <div className="col-span-1 flex flex-col gap-4">
          {/* KPI row + small chart */}
          <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-12 lg:px-6">
            <div className="lg:col-span-8">
              <SectionCards />
            </div>
            <div className="lg:col-span-4">
              <ProjectionsActualsCard />
            </div>
          </div>
          <div className="px-4 lg:px-6">
            <ChartAreaInteractive />
          </div>
          <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-12 lg:px-6">
            <div className="lg:col-span-7">
              <TopProductsTable />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-4">
              <RevenueByLocation />
              <TotalSalesDonut />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
