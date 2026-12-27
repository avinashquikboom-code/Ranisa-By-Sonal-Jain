"use client";

import { useAdminStore } from "@/store/admin.store";
import { BookingStatusBadge } from "@/components/shared/StatusBadge";

export default function ReturnsPage() {
  const bookings = useAdminStore((s) => s.bookings);
  const returns = bookings.filter((b) =>
    ["Picked Up", "In Use", "Returned", "Completed"].includes(b.status)
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
          Returns &amp; Condition Inspection
        </h1>
        <p className="text-xs sm:text-sm text-[#6D716B]">
          Inspect returned outfits, track cleaning/maintenance, and approve deposit refunds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {returns.map((r) => (
          <div
            key={r.id}
            className="bg-white rounded-2xl border border-[#E7DFCF] p-5 flex items-center justify-between gap-4 shadow-xs"
          >
            <div>
              <p className="text-xs font-semibold text-[#B18B35]">{r.id}</p>
              <h3 className="font-display text-lg font-semibold text-[#064442]">
                {r.outfit}
              </h3>
              <p className="text-xs text-[#6D716B] mt-0.5">
                {r.customer} • Due: {r.returnDate}
              </p>
            </div>
            <BookingStatusBadge status={r.status} />
          </div>
        ))}
      </div>
    </div>
  );
}
