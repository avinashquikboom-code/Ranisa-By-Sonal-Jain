"use client";

import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";

export default function CustomersPage() {
  const customers = useAdminStore((s) => s.customers);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
            Customers
          </h1>
          <p className="text-xs sm:text-sm text-[#6D716B]">
            Directory of bridal, reception, and festive rental clients.
          </p>
        </div>
        <Link
          href="/customers/new"
          className="h-10 px-5 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] inline-flex items-center gap-2"
        >
          <i className="ri-user-add-line" />
          Add Customer
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-[#E7DFCF] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-[#FBF8F0] border-b border-[#E7DFCF] text-[11px] font-semibold uppercase tracking-wider text-[#6D716B]">
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4 text-center">Bookings</th>
                <th className="py-3 px-4 text-right">Total Spent</th>
                <th className="py-3 px-4">Last Event</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0] text-sm">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-[#FBF8F0]/60">
                  <td className="py-3.5 px-4 font-semibold text-[#064442]">
                    {c.name}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#6D716B]">
                    <p className="text-[#172D2B]">{c.phone}</p>
                    <p>{c.email}</p>
                  </td>
                  <td className="py-3.5 px-4 text-[#172D2B]">{c.city}</td>
                  <td className="py-3.5 px-4 text-center font-semibold">
                    {c.totalBookings}
                  </td>
                  <td className="py-3.5 px-4 text-right font-bold text-[#172D2B]">
                    {formatINR(c.totalSpent)}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#6D716B]">
                    {c.lastEvent}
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
