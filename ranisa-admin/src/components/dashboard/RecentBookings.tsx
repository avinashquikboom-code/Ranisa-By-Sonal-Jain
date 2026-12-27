"use client";

import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";
import { BookingStatusBadge } from "@/components/shared/StatusBadge";

export function RecentBookings() {
  const bookings = useAdminStore((s) => s.bookings);
  const rows = bookings.slice(0, 5);

  return (
    <div className="bg-white rounded-2xl border border-[#E7DFCF] shadow-[0_2px_10px_rgba(6,68,66,0.03)] overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#E7DFCF]">
        <h2 className="font-display text-lg sm:text-xl font-semibold text-[#064442]">
          Recent Bookings
        </h2>
        <Link
          href="/bookings"
          className="text-xs font-semibold text-[#B18B35] hover:text-[#064442] transition-colors inline-flex items-center gap-1"
        >
          View All Bookings
          <i className="ri-arrow-right-line" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-[#FBF8F0] border-b border-[#E7DFCF] text-[11px] font-semibold uppercase tracking-wider text-[#6D716B]">
              <th className="py-3 px-4">Booking ID</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Outfit</th>
              <th className="py-3 px-4">Rental Dates</th>
              <th className="py-3 px-4 text-right">Amount</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFEAE0] text-sm">
            {rows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-[#FBF8F0]/60 transition-colors"
              >
                <td className="py-3.5 px-4 font-semibold text-[#064442] whitespace-nowrap text-xs">
                  {row.id}
                </td>
                <td className="py-3.5 px-4 font-medium text-[#172D2B] whitespace-nowrap">
                  {row.customer}
                </td>
                <td className="py-3.5 px-4 text-[#6D716B] whitespace-nowrap">
                  {row.outfit}
                </td>
                <td className="py-3.5 px-4 text-xs text-[#6D716B] whitespace-nowrap">
                  {row.datesLabel}
                </td>
                <td className="py-3.5 px-4 text-right font-bold text-[#172D2B] whitespace-nowrap">
                  {formatINR(row.amount)}
                </td>
                <td className="py-3.5 px-4">
                  <BookingStatusBadge status={row.status} />
                </td>
                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  <Link
                    href={`/bookings/${row.id}`}
                    aria-label={`View ${row.id}`}
                    className="inline-flex h-8 w-8 rounded-lg items-center justify-center text-[#064442] hover:bg-[#F3EAD3] transition-colors"
                  >
                    <i className="ri-eye-line text-base" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
