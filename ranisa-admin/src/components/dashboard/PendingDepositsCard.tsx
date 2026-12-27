"use client";

import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";
import { BookingStatusBadge } from "@/components/shared/StatusBadge";

export function PendingDepositsCard() {
  const bookings = useAdminStore((s) => s.bookings);
  const items = bookings.slice(0, 4);
  const totalHeld = items.reduce((sum, b) => sum + b.depositAmount, 0);

  return (
    <div className="bg-white rounded-2xl border border-[#E7DFCF] shadow-[0_2px_10px_rgba(6,68,66,0.03)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 border-b border-[#E7DFCF]">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-semibold text-[#064442]">
            Refundable Deposits &amp; Returns
          </h2>
          <p className="text-xs text-[#6D716B] mt-0.5">
            Held deposits pending return inspection:{" "}
            <strong className="text-[#B18B35]">{formatINR(totalHeld)}</strong>
          </p>
        </div>
        <Link
          href="/payments"
          className="text-xs font-semibold text-[#B18B35] hover:text-[#064442] transition-colors inline-flex items-center gap-1"
        >
          Manage Deposits
          <i className="ri-arrow-right-line" />
        </Link>
      </div>

      <div className="divide-y divide-[#EFEAE0]">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/bookings/${item.id}`}
            className="px-5 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-[#FBF8F0]/60 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="h-9 w-9 rounded-xl bg-[#FBF3DF] text-[#B18B35] flex items-center justify-center shrink-0">
                <i className="ri-shield-check-line text-lg" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#172D2B] truncate">
                  {item.customer} —{" "}
                  <span className="font-normal text-[#6D716B]">
                    {item.outfit}
                  </span>
                </p>
                <p className="text-[11px] text-[#6D716B]">
                  {item.id} • Return due {item.returnDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 ml-auto">
              <div className="text-right">
                <p className="text-sm font-bold text-[#064442]">
                  {formatINR(item.depositAmount)}
                </p>
                <p className="text-[10px] text-[#6D716B]">Refundable</p>
              </div>
              <BookingStatusBadge status={item.status} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
