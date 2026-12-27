"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

const STATUS_DATA = [
  { status: "Confirmed", count: 142, color: "#064442" },
  { status: "Active", count: 36, color: "#B18B35" },
  { status: "Upcoming", count: 31, color: "#0C5753" },
  { status: "Completed", count: 204, color: "#159447" },
  { status: "Cancelled", count: 15, color: "#D94B4B" },
];

export function BookingStatusChart() {
  return (
    <div className="bg-white rounded-2xl border border-[#E8E3D5] p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)]">
      <h2 className="font-display text-lg font-semibold text-[#064442] mb-1">
        Booking Status Overview
      </h2>
      <p className="text-xs text-[#77766F] mb-4">
        Distribution across the rental lifecycle
      </p>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={STATUS_DATA}
            layout="vertical"
            margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#EFEAE0" horizontal={false} />
            <XAxis type="number" tick={{ fill: "#77766F", fontSize: 11 }} axisLine={false} />
            <YAxis
              type="category"
              dataKey="status"
              tick={{ fill: "#172D2B", fontSize: 12 }}
              width={78}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #E8E3D5",
                fontSize: 12,
              }}
            />
            <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={20}>
              {STATUS_DATA.map((entry) => (
                <Cell key={entry.status} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
