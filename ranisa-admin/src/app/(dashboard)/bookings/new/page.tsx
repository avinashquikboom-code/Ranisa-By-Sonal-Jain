"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";

export default function NewBookingPage() {
  const router = useRouter();
  const outfits = useAdminStore((s) => s.outfits);
  const addBooking = useAdminStore((s) => s.addBooking);

  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [outfitId, setOutfitId] = useState(outfits[0]?.id ?? "");
  const [size, setSize] = useState<"S" | "M" | "L" | "XL">("M");
  const [pickupDate, setPickupDate] = useState("2027-01-20");
  const [returnDate, setReturnDate] = useState("2027-01-23");

  const selectedOutfit = outfits.find((o) => o.id === outfitId) ?? outfits[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer || !phone || !selectedOutfit) return;
    addBooking({
      id: `RBK-${Math.floor(10000000 + Math.random() * 90000000)}`,
      customer,
      phone,
      email: email || "guest@example.com",
      outfit: selectedOutfit.name,
      sku: selectedOutfit.sku,
      size,
      pickupDate,
      returnDate,
      datesLabel: `${pickupDate.slice(5)} – ${returnDate.slice(5)}`,
      rentalAmount: selectedOutfit.price3Days,
      depositAmount: selectedOutfit.securityDeposit,
      amount: selectedOutfit.price3Days + selectedOutfit.securityDeposit,
      status: "Confirmed",
      paymentStatus: "Pending",
      eventType: "Wedding",
    });
    router.push("/bookings");
  };

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
          Create New Booking
        </h1>
        <Link href="/bookings" className="text-xs font-semibold text-[#B18B35]">
          ← Back to Bookings
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-[#E7DFCF] p-6 space-y-4 shadow-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">Customer Name *</label>
            <input
              required
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Phone *</label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Select Outfit</label>
            <select
              value={outfitId}
              onChange={(e) => setOutfitId(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
            >
              {outfits.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name} ({o.sku})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Size</label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value as "S" | "M" | "L" | "XL")}
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
            >
              {["S", "M", "L", "XL"].map((sz) => (
                <option key={sz}>{sz}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Pickup Date</label>
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Return Date</label>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="h-11 px-6 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
        >
          Save Booking
        </button>
      </form>
    </div>
  );
}
