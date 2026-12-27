"use client";

import { useState } from "react";
import { useAdminStore } from "@/store/admin.store";

export default function AvailabilityPage() {
  const bookings = useAdminStore((s) => s.bookings);
  const [view, setView] = useState<"month" | "week" | "day">("month");

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
            Availability Calendar
          </h1>
          <p className="text-xs sm:text-sm text-[#6D716B]">
            January 2027 — Visual pickup, active rental, and return schedule.
          </p>
        </div>

        <div className="flex gap-1 bg-white p-1 rounded-xl border border-[#E7DFCF]">
          {(["day", "week", "month"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                view === v ? "bg-[#064442] text-white" : "text-[#6D716B]"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 overflow-x-auto">
        <div className="grid grid-cols-7 gap-2 min-w-[600px]">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="text-center text-xs font-semibold text-[#B18B35] pb-2">
              {d}
            </div>
          ))}
          {days.map((day) => {
            const iso = `2027-01-${String(day).padStart(2, "0")}`;
            const hits = bookings.filter(
              (b) => iso >= b.pickupDate && iso <= b.returnDate
            );
            return (
              <div
                key={day}
                className="min-h-[82px] p-2 rounded-xl border border-[#EFEAE0] bg-[#FBF8F0]/50"
              >
                <span className="text-xs font-bold text-[#064442]">{day}</span>
                <div className="mt-1 space-y-1">
                  {hits.slice(0, 2).map((h) => (
                    <div
                      key={h.id}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-[#064442] text-white truncate"
                    >
                      {h.sku}: {h.customer.split(" ")[0]}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
