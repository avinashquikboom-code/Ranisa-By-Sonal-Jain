import { StatsCard } from "@/components/dashboard/StatsCard";
import { BookingRevenueChart } from "@/components/dashboard/BookingRevenueChart";
import { OutfitAvailabilityChart } from "@/components/dashboard/OutfitAvailabilityChart";
import { MostRentedOutfit } from "@/components/dashboard/MostRentedOutfit";
import { RecentBookings } from "@/components/dashboard/RecentBookings";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { TodaysSchedule } from "@/components/dashboard/TodaysSchedule";
import { LowInventory } from "@/components/dashboard/LowInventory";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 5 Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 min-w-0">
        <StatsCard
          index={0}
          title="Total Bookings"
          value="428"
          growth="+18% vs last month"
          icon="ri-calendar-check-line"
          bgClass="bg-[#F4F9F8]"
          iconBgClass="bg-[#064442]/10"
          iconTextClass="text-[#064442]"
        />
        <StatsCard
          index={1}
          title="Active Rentals"
          value="36"
          icon="ri-t-shirt-2-line"
          bgClass="bg-[#FCF7EC]"
          iconBgClass="bg-[#B18B35]/15"
          iconTextClass="text-[#B18B35]"
        />
        <StatsCard
          index={2}
          title="Upcoming Pickups"
          value="14"
          icon="ri-store-2-line"
          bgClass="bg-[#F1F8F4]"
          iconBgClass="bg-[#159447]/15"
          iconTextClass="text-[#159447]"
        />
        <StatsCard
          index={3}
          title="Upcoming Returns"
          value="17"
          icon="ri-arrow-go-back-line"
          bgClass="bg-[#FDF4F4]"
          iconBgClass="bg-[#D94B4B]/12"
          iconTextClass="text-[#D94B4B]"
        />
        <div className="col-span-2 md:col-span-1">
          <StatsCard
            index={4}
            title="Revenue (This Month)"
            value="₹4,98,000"
            growth="+24% vs last month"
            icon="ri-money-rupee-circle-line"
            bgClass="bg-white"
            iconBgClass="bg-[#B18B35]/15"
            iconTextClass="text-[#064442]"
          />
        </div>
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7">
          <BookingRevenueChart />
        </div>
        <div className="xl:col-span-5 space-y-5">
          <OutfitAvailabilityChart />
          <MostRentedOutfit />
        </div>
      </div>

      {/* Recent Bookings + Right Widgets */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8">
          <RecentBookings />
        </div>
        <div className="xl:col-span-4 space-y-5">
          <QuickActions />
          <TodaysSchedule />
          <LowInventory />
        </div>
      </div>
    </div>
  );
}
