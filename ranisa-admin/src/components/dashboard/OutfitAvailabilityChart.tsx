"use client";

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { OUTFIT_AVAILABILITY_DATA } from "@/data/mockData";

export function OutfitAvailabilityChart() {
  return (
    <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)]">
      <h2 className="font-display text-lg font-semibold text-[#064442] mb-3">
        Outfit Availability
      </h2>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative h-[175px] w-[175px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={OUTFIT_AVAILABILITY_DATA}
                cx="50%"
                cy="50%"
                innerRadius={54}
                outerRadius={78}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {OUTFIT_AVAILABILITY_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: 10,
                  border: "1px solid #E7DFCF",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-bold text-[#064442] leading-none">
              512
            </span>
            <span className="text-[10px] text-[#6D716B] mt-1">
              Total Outfits
            </span>
          </div>
        </div>

        <ul className="flex-1 w-full space-y-2.5">
          {OUTFIT_AVAILABILITY_DATA.map((item) => (
            <li
              key={item.name}
              className="flex items-center justify-between gap-2 text-xs"
            >
              <span className="flex items-center gap-2 text-[#172D2B]">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.name}</span>
              </span>
              <span className="font-semibold text-[#172D2B] whitespace-nowrap">
                {item.value}{" "}
                <span className="text-[#6D716B] font-normal">({item.pct})</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
