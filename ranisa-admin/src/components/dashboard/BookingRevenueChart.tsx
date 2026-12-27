"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { BOOKING_REVENUE_TREND } from "@/data/mockData";
import { formatINR } from "@/lib/utils";

export function BookingRevenueChart() {
  const [range, setRange] = useState<"6m" | "1y">("6m");

  const data =
    range === "6m"
      ? BOOKING_REVENUE_TREND
      : [
          { month: "Jan", bookings: 44, revenue: 51000 },
          { month: "Feb", bookings: 49, revenue: 58000 },
          { month: "Mar", bookings: 57, revenue: 66000 },
          { month: "Apr", bookings: 48, revenue: 54000 },
          { month: "May", bookings: 62, revenue: 73000 },
          { month: "Jun", bookings: 58, revenue: 68000 },
          ...BOOKING_REVENUE_TREND,
        ];

  return (
    <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-semibold text-[#064442]">
            Booking &amp; Revenue Trend
          </h2>
          <p className="text-xs text-[#6D716B]">
            Bookings (bars) vs Revenue in ₹ (line)
          </p>
        </div>

        <div className="flex gap-1.5 bg-[#FBF8F0] p-1 rounded-xl border border-[#E7DFCF]">
          {(
            [
              { id: "6m", label: "6 Months" },
              { id: "1y", label: "Yearly" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setRange(opt.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                range === opt.id
                  ? "bg-[#064442] text-white"
                  : "text-[#6D716B] hover:text-[#172D2B]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#EFEAE0" />
            <XAxis
              dataKey="month"
              tick={{ fill: "#6D716B", fontSize: 12 }}
              axisLine={{ stroke: "#E7DFCF" }}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: "#6D716B", fontSize: 11 }}
              axisLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
              tick={{ fill: "#B18B35", fontSize: 11 }}
              axisLine={false}
            />
            <Tooltip
              formatter={(value, name) =>
                name === "Revenue"
                  ? [formatINR(Number(value)), "Revenue"]
                  : [value, "Bookings"]
              }
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #E7DFCF",
                fontSize: 12,
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar
              yAxisId="left"
              dataKey="bookings"
              name="Bookings"
              fill="#064442"
              radius={[6, 6, 0, 0]}
              barSize={range === "6m" ? 30 : 18}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#B18B35"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: "#B18B35" }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
