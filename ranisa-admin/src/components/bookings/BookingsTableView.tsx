"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";
import { BookingStatusBadge } from "@/components/shared/StatusBadge";
import type { BookingStatus } from "@/types/admin.types";

const STATUS_OPTIONS: Array<BookingStatus | "All"> = [
  "All",
  "Confirmed",
  "Picked Up",
  "In Use",
  "Returned",
  "Completed",
  "Cancelled",
];

interface BookingsTableViewProps {
  title?: string;
  subtitle?: string;
  initialStatus?: BookingStatus | "All";
  lockStatus?: boolean;
}

export function BookingsTableView({
  title = "Bookings Management",
  subtitle = "Track rental bookings, pickups, active rentals, returns, and deposits.",
  initialStatus = "All",
  lockStatus = false,
}: BookingsTableViewProps) {
  const bookings = useAdminStore((s) => s.bookings);
  const updateBookingStatus = useAdminStore((s) => s.updateBookingStatus);

  const [statusFilter, setStatusFilter] = useState<BookingStatus | "All">(
    initialStatus
  );
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      const okStatus = statusFilter === "All" || b.status === statusFilter;
      const okQuery =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.customer.toLowerCase().includes(q) ||
        b.outfit.toLowerCase().includes(q) ||
        b.sku.toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [bookings, statusFilter, search]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-[#6D716B]">{subtitle}</p>
        </div>
        <Link
          href="/bookings/new"
          className="h-10 px-5 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] inline-flex items-center gap-2"
        >
          <i className="ri-add-line" />
          Create Booking
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-[#E7DFCF] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {!lockStatus ? (
          <div className="flex flex-wrap gap-1.5">
            {STATUS_OPTIONS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  statusFilter === st
                    ? "bg-[#064442] text-white"
                    : "bg-[#FBF8F0] text-[#6D716B] hover:text-[#172D2B]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-xs font-semibold text-[#064442]">
            Showing <span className="text-[#B18B35]">{filtered.length}</span>{" "}
            record{filtered.length === 1 ? "" : "s"} in{" "}
            <span>{title}</span>
          </p>
        )}

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Booking ID, customer, outfit..."
          className="h-9 px-3.5 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] text-xs sm:text-sm w-full lg:w-72 focus:outline-none focus:border-[#B18B35]"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#E7DFCF] shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#6D716B]">
            No bookings currently found in <strong>{title}</strong>.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#FBF8F0] border-b border-[#E7DFCF] text-[11px] font-semibold uppercase tracking-wider text-[#6D716B]">
                  <th className="py-3 px-4">Booking ID</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Outfit (SKU)</th>
                  <th className="py-3 px-4">Rental Dates</th>
                  <th className="py-3 px-4 text-right">Total</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Update Status</th>
                  <th className="py-3 px-4 text-right">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0] text-sm">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FBF8F0]/60">
                    <td className="py-3.5 px-4 text-xs font-semibold text-[#064442]">
                      {b.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#172D2B]">{b.customer}</p>
                      <p className="text-[11px] text-[#6D716B]">{b.phone}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-[#172D2B]">{b.outfit}</p>
                      <p className="text-[11px] text-[#6D716B]">
                        {b.sku} • Size {b.size}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#6D716B]">
                      {b.datesLabel}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#172D2B]">
                      {formatINR(b.amount)}
                    </td>
                    <td className="py-3.5 px-4">
                      <BookingStatusBadge status={b.status} />
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={b.status}
                        onChange={(e) =>
                          updateBookingStatus(
                            b.id,
                            e.target.value as BookingStatus
                          )
                        }
                        className="h-8 px-2 rounded-lg border border-[#E7DFCF] bg-[#FBF8F0] text-xs cursor-pointer"
                      >
                        {STATUS_OPTIONS.filter((s) => s !== "All").map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/bookings/${b.id}`}
                        className="inline-flex h-8 w-8 rounded-lg items-center justify-center text-[#064442] hover:bg-[#F3EAD3]"
                      >
                        <i className="ri-eye-line" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
