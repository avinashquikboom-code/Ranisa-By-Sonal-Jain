"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { formatINR } from "@/lib/utils";

const CATEGORY_REVENUE = [
  { category: "Bridal", revenue: 186000 },
  { category: "Gowns", revenue: 94000 },
  { category: "Sarees", revenue: 72000 },
  { category: "Chaniya", revenue: 64000 },
  { category: "Party", revenue: 48000 },
  { category: "Festive", revenue: 34000 },
];

export function RevenueBreakdownChart() {
  return (
    <div className="bg-white rounded-2xl border border-[#E8E3D5] p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)]">
      <h2 className="font-display text-lg font-semibold text-[#064442] mb-1">
        Revenue Breakdown by Collection
      </h2>
      <p className="text-xs text-[#77766F] mb-4">
        Contribution across designer categories (₹)
      </p>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={CATEGORY_REVENUE}
            margin={{ top: 8, right: 10, left: -8, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#EFEAE0" vertical={false} />
            <XAxis dataKey="category" tick={{ fill: "#77766F", fontSize: 11 }} axisLine={false} />
            <YAxis
              tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
              tick={{ fill: "#77766F", fontSize: 11 }}
              axisLine={false}
            />
            <Tooltip
              formatter={(v) => [formatINR(Number(v)), "Revenue"]}
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #E8E3D5",
                fontSize: 12,
              }}
            />
            <Bar dataKey="revenue" fill="#B18B35" radius={[8, 8, 0, 0]} barSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
