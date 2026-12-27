"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";
import { BookingStatusBadge } from "@/components/shared/StatusBadge";
import type { BookingStatus } from "@/types/admin.types";

export default function BookingDetailPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const bookings = useAdminStore((s) => s.bookings);
  const updateBookingStatus = useAdminStore((s) => s.updateBookingStatus);

  const booking = bookings.find((b) => b.id === bookingId) ?? bookings[0];
  if (!booking) return null;

  return (
    <div className="w-full min-w-0 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/bookings"
            className="text-xs font-semibold text-[#B18B35] hover:underline"
          >
            ← Back to Bookings
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442] mt-1">
            {booking.id}
          </h1>
        </div>
        <BookingStatusBadge status={booking.status} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 space-y-2 text-sm">
          <h2 className="font-display text-lg font-semibold text-[#064442] mb-2">
            Outfit &amp; Schedule
          </h2>
          <p><strong className="text-[#6D716B]">Outfit:</strong> {booking.outfit}</p>
          <p><strong className="text-[#6D716B]">SKU:</strong> {booking.sku}</p>
          <p><strong className="text-[#6D716B]">Size:</strong> {booking.size}</p>
          <p><strong className="text-[#6D716B]">Dates:</strong> {booking.pickupDate} → {booking.returnDate}</p>
          <p><strong className="text-[#6D716B]">Event:</strong> {booking.eventType}</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 space-y-2 text-sm">
          <h2 className="font-display text-lg font-semibold text-[#064442] mb-2">
            Customer &amp; Payment
          </h2>
          <p><strong className="text-[#6D716B]">Name:</strong> {booking.customer}</p>
          <p><strong className="text-[#6D716B]">Phone:</strong> {booking.phone}</p>
          <p><strong className="text-[#6D716B]">Email:</strong> {booking.email}</p>
          <p><strong className="text-[#6D716B]">Rental:</strong> {formatINR(booking.rentalAmount)}</p>
          <p><strong className="text-[#6D716B]">Deposit:</strong> {formatINR(booking.depositAmount)}</p>
          <p className="font-bold text-[#064442] pt-1">Total: {formatINR(booking.amount)}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5">
        <h2 className="font-display text-lg font-semibold text-[#064442] mb-3">
          Update Lifecycle Status
        </h2>
        <div className="flex flex-wrap gap-2">
          {(["Confirmed", "Picked Up", "In Use", "Returned", "Completed", "Cancelled"] as BookingStatus[]).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => updateBookingStatus(booking.id, st)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                booking.status === st
                  ? "bg-[#064442] text-white border-[#064442]"
                  : "bg-[#FBF8F0] border-[#E7DFCF] text-[#172D2B] hover:border-[#B18B35]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
