import { BookingRevenueChart } from "@/components/dashboard/BookingRevenueChart";
import { OutfitAvailabilityChart } from "@/components/dashboard/OutfitAvailabilityChart";

export default function ReportsPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
            Reports &amp; Analytics
          </h1>
          <p className="text-xs sm:text-sm text-[#6D716B]">
            Revenue performance, booking volume, and inventory utilization.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7">
          <BookingRevenueChart />
        </div>
        <div className="xl:col-span-5">
          <OutfitAvailabilityChart />
        </div>
      </div>
    </div>
  );
}
