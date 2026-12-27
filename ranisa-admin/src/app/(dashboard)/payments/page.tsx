"use client";

import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";

export default function PaymentsPage() {
  const bookings = useAdminStore((s) => s.bookings);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
          Payments &amp; Refundable Deposits
        </h1>
        <p className="text-xs sm:text-sm text-[#6D716B]">
          Track transactions, security deposits, and refund statuses.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E7DFCF] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-[#FBF8F0] border-b border-[#E7DFCF] text-[11px] font-semibold uppercase tracking-wider text-[#6D716B]">
                <th className="py-3 px-4">Booking Ref</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4 text-right">Rental</th>
                <th className="py-3 px-4 text-right">Deposit</th>
                <th className="py-3 px-4 text-right">Total</th>
                <th className="py-3 px-4">Payment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0] text-sm">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#FBF8F0]/60">
                  <td className="py-3.5 px-4 text-xs font-semibold text-[#064442]">{b.id}</td>
                  <td className="py-3.5 px-4 font-medium">{b.customer}</td>
                  <td className="py-3.5 px-4 text-right">{formatINR(b.rentalAmount)}</td>
                  <td className="py-3.5 px-4 text-right text-[#B18B35] font-medium">{formatINR(b.depositAmount)}</td>
                  <td className="py-3.5 px-4 text-right font-bold">{formatINR(b.amount)}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E8F6EE] text-[#159447]">
                      {b.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
