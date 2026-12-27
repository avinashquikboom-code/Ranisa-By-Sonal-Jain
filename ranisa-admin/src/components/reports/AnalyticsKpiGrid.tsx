"use client";

import { motion } from "framer-motion";
import { formatINR } from "@/lib/utils";

interface AnalyticsKpiGridProps {
  totalRevenue: number;
  totalBookings: number;
  activeRentals: number;
  completedRentals: number;
  cancelledBookings: number;
}

export function AnalyticsKpiGrid({
  totalRevenue,
  totalBookings,
  activeRentals,
  completedRentals,
  cancelledBookings,
}: AnalyticsKpiGridProps) {
  const avgBookingValue = Math.round(totalRevenue / Math.max(1, totalBookings));

  const cards = [
    {
      title: "Total Revenue",
      value: formatINR(totalRevenue),
      change: "+24.2%",
      positive: true,
      icon: "ri-money-rupee-circle-line",
      iconBg: "bg-[#FBF3DF]",
      iconText: "text-[#B18B35]",
    },
    {
      title: "Total Bookings",
      value: totalBookings.toLocaleString("en-IN"),
      change: "+18.4%",
      positive: true,
      icon: "ri-calendar-check-line",
      iconBg: "bg-[#064442]/10",
      iconText: "text-[#064442]",
    },
    {
      title: "Avg. Booking Value",
      value: formatINR(avgBookingValue),
      change: "+5.1%",
      positive: true,
      icon: "ri-funds-line",
      iconBg: "bg-[#E8F6EE]",
      iconText: "text-[#159447]",
    },
    {
      title: "Active Rentals",
      value: String(activeRentals),
      change: "+12.0%",
      positive: true,
      icon: "ri-t-shirt-2-line",
      iconBg: "bg-[#FBF3DF]",
      iconText: "text-[#B18B35]",
    },
    {
      title: "Completed Rentals",
      value: completedRentals.toLocaleString("en-IN"),
      change: "+21.6%",
      positive: true,
      icon: "ri-checkbox-circle-line",
      iconBg: "bg-[#E8F6EE]",
      iconText: "text-[#159447]",
    },
    {
      title: "Cancelled Bookings",
      value: String(cancelledBookings),
      change: "-3.4%",
      positive: true,
      icon: "ri-close-circle-line",
      iconBg: "bg-[#FDECEC]",
      iconText: "text-[#D94B4B]",
    },
    {
      title: "Total Outfits",
      value: "512",
      change: "+8 added",
      positive: true,
      icon: "ri-store-2-line",
      iconBg: "bg-[#064442]/10",
      iconText: "text-[#064442]",
    },
    {
      title: "Inventory Utilization",
      value: "84%",
      change: "+6.2%",
      positive: true,
      icon: "ri-pie-chart-2-line",
      iconBg: "bg-[#EAF3FD]",
      iconText: "text-[#2264B5]",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4">
      {cards.map((c, idx) => (
        <motion.div
          key={c.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.03 }}
          className="bg-white rounded-2xl border border-[#E8E3D5] p-4 sm:p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)] hover:shadow-[0_6px_20px_rgba(6,68,66,0.07)] transition-shadow"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-medium text-[#77766F]">{c.title}</p>
            <span
              className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${c.iconBg} ${c.iconText}`}
            >
              <i className={`${c.icon} text-lg`} />
            </span>
          </div>
          <p className="mt-2.5 text-2xl font-bold text-[#172D2B] tracking-tight">
            {c.value}
          </p>
          <p className="mt-1 text-[11px] font-semibold inline-flex items-center gap-1 text-[#159447]">
            <i className="ri-arrow-up-line" />
            <span>{c.change}</span>
            <span className="font-normal text-[#77766F]">vs prev. period</span>
          </p>
        </motion.div>
      ))}
    </div>
  );
}
