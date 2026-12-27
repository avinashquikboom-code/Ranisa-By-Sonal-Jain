import Link from "next/link";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { BookingRevenueChart } from "@/components/dashboard/BookingRevenueChart";
import { OutfitAvailabilityChart } from "@/components/dashboard/OutfitAvailabilityChart";
import { MostRentedOutfit } from "@/components/dashboard/MostRentedOutfit";
import { RecentBookings } from "@/components/dashboard/RecentBookings";
import { PendingDepositsCard } from "@/components/dashboard/PendingDepositsCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { TodaysSchedule } from "@/components/dashboard/TodaysSchedule";
import { LowInventory } from "@/components/dashboard/LowInventory";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Executive Welcome Banner */}
      <section className="relative rounded-2xl bg-[#064442] text-white px-5 sm:px-7 py-5 sm:py-6 overflow-hidden border border-[#B18B35]/30 shadow-[0_6px_24px_rgba(6,68,66,0.12)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[#D4B86A]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 -bottom-16 h-40 w-40 rounded-full border border-[#D4B86A]/15"
        />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4B86A]">
              <i className="ri-vip-crown-2-line" />
              Boutique Operations Overview
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold leading-tight">
              Good Evening, Admin
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-white/80 max-w-xl">
              You have <strong className="text-[#D4B86A]">14 pickups</strong> and{" "}
              <strong className="text-[#D4B86A]">17 returns</strong> scheduled
              today at the Vadodara flagship boutique.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/bookings/new"
              className="h-10 px-5 rounded-xl bg-[#B18B35] text-white text-xs sm:text-sm font-semibold hover:bg-[#9c782a] transition-colors inline-flex items-center gap-1.5 shadow-sm"
            >
              <i className="ri-add-line text-base" />
              New Booking
            </Link>
            <Link
              href="/outfits/new"
              className="h-10 px-5 rounded-xl bg-white/10 border border-[#D4B86A]/45 text-white text-xs sm:text-sm font-semibold hover:bg-white/20 transition-colors inline-flex items-center gap-1.5"
            >
              <i className="ri-t-shirt-2-line text-base text-[#D4B86A]" />
              Add Outfit
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 min-w-0">
        <StatsCard
          index={0}
          title="Total Bookings"
          value="428"
          growth="+18% vs last month"
          icon="ri-calendar-check-line"
          bgClass="bg-white"
          iconBgClass="bg-[#064442]/10"
          iconTextClass="text-[#064442]"
        />
        <StatsCard
          index={1}
          title="Active Rentals"
          value="36"
          icon="ri-t-shirt-2-line"
          bgClass="bg-white"
          iconBgClass="bg-[#FBF3DF]"
          iconTextClass="text-[#B18B35]"
        />
        <StatsCard
          index={2}
          title="Upcoming Pickups"
          value="14"
          icon="ri-store-2-line"
          bgClass="bg-white"
          iconBgClass="bg-[#E8F6EE]"
          iconTextClass="text-[#159447]"
        />
        <StatsCard
          index={3}
          title="Upcoming Returns"
          value="17"
          icon="ri-arrow-go-back-line"
          bgClass="bg-white"
          iconBgClass="bg-[#FDECEC]"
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
            iconBgClass="bg-[#FBF3DF]"
            iconTextClass="text-[#064442]"
          />
        </div>
      </div>

      {/* Balanced Analytics Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-8">
          <BookingRevenueChart />
        </div>
        <div className="xl:col-span-4 flex flex-col gap-5">
          <OutfitAvailabilityChart />
          <MostRentedOutfit />
        </div>
      </div>

      {/* Operations Row: Recent Bookings + Side Action Rail */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 space-y-5">
          <RecentBookings />
          <PendingDepositsCard />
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
