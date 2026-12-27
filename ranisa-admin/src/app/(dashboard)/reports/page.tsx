"use client";

import { useMemo, useState } from "react";
import { BookingRevenueChart } from "@/components/dashboard/BookingRevenueChart";
import { OutfitAvailabilityChart } from "@/components/dashboard/OutfitAvailabilityChart";
import { ExportReportMenu } from "@/components/reports/ExportReportMenu";
import { AnalyticsKpiGrid } from "@/components/reports/AnalyticsKpiGrid";
import { BookingStatusChart } from "@/components/reports/BookingStatusChart";
import { TopRentedOutfits } from "@/components/reports/TopRentedOutfits";
import { RevenueBreakdownChart } from "@/components/reports/RevenueBreakdownChart";
import { InventoryPerformance } from "@/components/reports/InventoryPerformance";

const DATE_RANGES = [
  { id: "today", label: "Today", rev: 28500, bk: 5, active: 36, comp: 4, canc: 0 },
  { id: "7d", label: "Last 7 Days", rev: 124000, bk: 26, active: 36, comp: 19, canc: 1 },
  { id: "30d", label: "Last 30 Days", rev: 498000, bk: 112, active: 36, comp: 72, canc: 4 },
  { id: "6m", label: "Last 6 Months", rev: 2640000, bk: 428, active: 36, comp: 348, canc: 15 },
  { id: "1y", label: "This Year", rev: 4850000, bk: 814, active: 36, comp: 690, canc: 28 },
];

export default function ReportsPage() {
  const [rangeId, setRangeId] = useState("30d");
  const [refreshing, setRefreshing] = useState(false);

  const currentRange = useMemo(
    () => DATE_RANGES.find((r) => r.id === rangeId) ?? DATE_RANGES[2],
    [rangeId]
  );

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 450);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
            Reports &amp; Analytics
          </h1>
          <p className="text-xs sm:text-sm text-[#77766F] mt-0.5">
            Track revenue performance, booking trends and inventory utilization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={rangeId}
            onChange={(e) => setRangeId(e.target.value)}
            aria-label="Select date range"
            className="h-10 px-3.5 rounded-xl bg-white border border-[#E8E3D5] text-xs sm:text-sm font-medium text-[#172D2B] focus:outline-none focus:border-[#B18B35] cursor-pointer"
          >
            {DATE_RANGES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleRefresh}
            aria-label="Refresh analytics"
            className="h-10 w-10 rounded-xl bg-white border border-[#E8E3D5] text-[#064442] flex items-center justify-center hover:border-[#B18B35] cursor-pointer"
          >
            <i
              className={`ri-refresh-line text-lg ${refreshing ? "animate-spin" : ""}`}
            />
          </button>

          <ExportReportMenu
            dateRangeLabel={currentRange.label}
            revenue={currentRange.rev}
            bookings={currentRange.bk}
          />
        </div>
      </div>

      {/* 8 KPI Summary Cards */}
      <AnalyticsKpiGrid
        totalRevenue={currentRange.rev}
        totalBookings={currentRange.bk}
        activeRentals={currentRange.active}
        completedRentals={currentRange.comp}
        cancelledBookings={currentRange.canc}
      />

      {/* Primary Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7">
          <BookingRevenueChart />
        </div>
        <div className="xl:col-span-5">
          <OutfitAvailabilityChart />
        </div>
      </div>

      {/* Secondary Analytics Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-6">
          <BookingStatusChart />
        </div>
        <div className="xl:col-span-6">
          <RevenueBreakdownChart />
        </div>
      </div>

      {/* Top 5 Outfits + Inventory Performance */}
      <TopRentedOutfits />
      <InventoryPerformance />
    </div>
  );
}
