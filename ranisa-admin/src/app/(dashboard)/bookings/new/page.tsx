"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { FormField, adminInputClass } from "@/components/common/FormField";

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
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Create New Booking"
        subtitle="Reserve an outfit for a customer and schedule pickup & return dates."
        action={
          <Link
            href="/bookings"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-white border border-[#E8E3D5] text-xs font-semibold text-[#064442] hover:border-[#B18B35]"
          >
            <i className="ri-arrow-left-line" />
            Back to Bookings
          </Link>
        }
      />

      <FormCard
        title="Booking Information"
        description="Fill in customer contact details and select rental dates."
        icon="ri-calendar-check-line"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Customer Name" required>
            <input
              required
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="e.g. Priya Sharma"
              className={adminInputClass}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Phone Number" required>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Email Address">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@example.com"
                className={adminInputClass}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Select Outfit" required>
              <select
                value={outfitId}
                onChange={(e) => setOutfitId(e.target.value)}
                className={adminInputClass}
              >
                {outfits.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name} ({o.sku})
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Size Selection" required>
              <select
                value={size}
                onChange={(e) =>
                  setSize(e.target.value as "S" | "M" | "L" | "XL")
                }
                className={adminInputClass}
              >
                {["S", "M", "L", "XL"].map((sz) => (
                  <option key={sz}>{sz}</option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Pickup Date" required>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Return Date" required>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="h-11 px-7 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
            >
              Save Booking
            </button>
            <Link
              href="/bookings"
              className="h-11 px-6 rounded-xl bg-white border border-[#E8E3D5] text-[#172D2B] text-sm font-semibold inline-flex items-center justify-center hover:bg-[#FBF8F0]"
            >
              Cancel
            </Link>
          </div>
        </form>
      </FormCard>
    </div>
  );
}
