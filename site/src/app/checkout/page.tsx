"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";
import { formatINR } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { BookingRecord } from "@/types";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(10, "Please enter a valid 10-digit phone number"),
  email: z.string().email("Please enter a valid email address"),
  deliveryMethod: z.enum(["boutique-pickup", "home-delivery"]),
  address: z.string().optional(),
  paymentMethod: z.enum(["upi", "card", "boutique"]),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const mounted = useMounted();
  const cart = useRanisaStore((s) => s.cart);
  const clearCart = useRanisaStore((s) => s.clearCart);
  const addBooking = useRanisaStore((s) => s.addBooking);
  const [confirmation, setConfirmation] = useState<BookingRecord | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      deliveryMethod: "boutique-pickup",
      paymentMethod: "upi",
    },
  });

  const deliveryMethod = watch("deliveryMethod");
  const items = mounted ? cart : [];
  const totalRental = items.reduce((s, i) => s + i.rentalPrice, 0);
  const totalDeposit = items.reduce((s, i) => s + i.securityDeposit, 0);
  const grandTotal = totalRental + totalDeposit;

  const onSubmit = (data: CheckoutValues) => {
    const record: BookingRecord = {
      id: `bk-${Date.now()}`,
      bookingRef: `RNJ-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: "Confirmed (Demo)",
      deliveryMethod: data.deliveryMethod,
      paymentMethod: data.paymentMethod,
      customerName: data.fullName,
      customerPhone: data.phone,
      customerEmail: data.email,
      items: [...items],
      totalRental,
      totalDeposit,
      grandTotal,
    };
    addBooking(record);
    setConfirmation(record);
    clearCart();
  };

  if (confirmation) {
    return (
      <div className="bg-[#FBF8F0] min-h-screen py-14 sm:py-20">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-3xl border border-[#E7DFCF] p-8 sm:p-10 text-center shadow-sm">
            <div className="h-16 w-16 rounded-full bg-[#F3EAD3] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="h-8 w-8 text-[#064442]" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B18B35]">
              Demo Booking Request Recorded
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#064442]">
              Thank You, {confirmation.customerName}
            </h1>
            <p className="mt-3 text-sm text-[#6D716B] max-w-md mx-auto">
              Reference <strong className="text-[#064442]">{confirmation.bookingRef}</strong>{" "}
              has been saved locally in this preview. No real payment was charged
              — connect your payment gateway to accept live bookings.
            </p>

            <div className="mt-6 p-4 rounded-2xl bg-[#FBF8F0] border border-[#E7DFCF] text-left text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-[#6D716B]">Total Rental</span>
                <span className="font-semibold text-[#172D2B]">
                  {formatINR(confirmation.totalRental)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6D716B]">Refundable Deposit</span>
                <span className="font-semibold text-[#B18B35]">
                  {formatINR(confirmation.totalDeposit)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E7DFCF] font-bold text-[#064442]">
                <span>Summary Total</span>
                <span>{formatINR(confirmation.grandTotal)}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/account"
                className="h-11 px-7 rounded-full bg-[#064442] text-white text-sm font-medium inline-flex items-center hover:bg-[#0C5753]"
              >
                View My Bookings
              </Link>
              <Link
                href="/collections"
                className="h-11 px-7 rounded-full border border-[#064442] text-[#064442] text-sm font-medium inline-flex items-center hover:bg-[#F3EAD3]/70"
              >
                Continue Browsing
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeading
          title="Rental Checkout"
          subtitle="Complete your customer details and delivery preferences."
        />

        {items.length === 0 ? (
          <div className="max-w-lg mx-auto bg-white rounded-3xl border border-[#E7DFCF] p-10 text-center">
            <p className="font-display text-xl text-[#064442] mb-3">
              No outfit selected for booking yet
            </p>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#064442] text-white text-sm font-medium"
            >
              Choose Your Outfit <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7DFCF] p-6 sm:p-8 shadow-xs">
                <h2 className="font-display text-xl font-semibold text-[#064442] mb-5">
                  1. Customer Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      {...register("fullName")}
                      placeholder="e.g. Priya Shah"
                      className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm focus:outline-none focus:border-[#B18B35]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      {...register("phone")}
                      placeholder="+91 98765 43210"
                      className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm focus:outline-none focus:border-[#B18B35]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      {...register("email")}
                      placeholder="name@example.com"
                      className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm focus:outline-none focus:border-[#B18B35]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-[#E7DFCF] p-6 sm:p-8 shadow-xs">
                <h2 className="font-display text-xl font-semibold text-[#064442] mb-5">
                  2. Pickup or Delivery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-start gap-3 p-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] cursor-pointer has-[:checked]:border-[#064442] has-[:checked]:bg-[#F3EAD3]/40">
                    <input
                      type="radio"
                      value="boutique-pickup"
                      {...register("deliveryMethod")}
                      className="mt-1 accent-[#064442]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#064442]">
                        Boutique Pickup (Free)
                      </p>
                      <p className="text-xs text-[#6D716B] mt-0.5">
                        Try &amp; pick up from our Vadodara flagship store
                      </p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 p-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] cursor-pointer has-[:checked]:border-[#064442] has-[:checked]:bg-[#F3EAD3]/40">
                    <input
                      type="radio"
                      value="home-delivery"
                      {...register("deliveryMethod")}
                      className="mt-1 accent-[#064442]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#064442]">
                        Doorstep Delivery
                      </p>
                      <p className="text-xs text-[#6D716B] mt-0.5">
                        Delivered within Vadodara &amp; select Gujarat cities
                      </p>
                    </div>
                  </label>
                </div>

                {deliveryMethod === "home-delivery" && (
                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
                      Delivery Address
                    </label>
                    <textarea
                      {...register("address")}
                      rows={3}
                      placeholder="Full street address, landmark, city, pincode"
                      className="w-full p-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm focus:outline-none focus:border-[#B18B35]"
                    />
                  </div>
                )}
              </div>

              <div className="bg-white rounded-3xl border border-[#E7DFCF] p-6 sm:p-8 shadow-xs">
                <h2 className="font-display text-xl font-semibold text-[#064442] mb-5">
                  3. Payment Preference (Preview Mode)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { value: "upi", label: "UPI / GPay / PhonePe" },
                    { value: "card", label: "Credit / Debit Card" },
                    { value: "boutique", label: "Pay at Boutique" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className="flex items-center gap-2.5 p-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-xs sm:text-sm font-medium cursor-pointer has-[:checked]:border-[#064442] has-[:checked]:bg-[#F3EAD3]/40"
                    >
                      <input
                        type="radio"
                        value={opt.value}
                        {...register("paymentMethod")}
                        className="accent-[#064442]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
                <p className="mt-3 text-xs text-[#6D716B]">
                  Note: Payment gateway integration is not live in this UI
                  preview; submitting records a local demo booking request.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="sticky top-28 bg-white rounded-3xl border border-[#E7DFCF] p-6 sm:p-8 shadow-xs">
                <h2 className="font-display text-xl font-semibold text-[#064442] pb-3 mb-4 border-b border-[#E7DFCF]">
                  Order Review
                </h2>
                <div className="space-y-4 mb-5">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="relative w-16 aspect-[3/4] rounded-lg overflow-hidden bg-[#F5EFE0] shrink-0">
                        <Image
                          src={item.productImage}
                          alt={item.productName}
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="flex-1 text-xs sm:text-sm">
                        <p className="font-display font-semibold text-[#064442]">
                          {item.productName}
                        </p>
                        <p className="text-[#6D716B]">
                          Size {item.size} • {item.duration} Days
                        </p>
                        <p className="text-[11px] text-[#6D716B] mt-0.5">
                          {item.pickupDate} → {item.returnDate}
                        </p>
                        <p className="font-bold text-[#064442] mt-1">
                          {formatINR(item.rentalPrice)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 text-sm border-t border-[#E7DFCF] pt-4">
                  <div className="flex justify-between text-[#6D716B]">
                    <span>Rental Subtotal</span>
                    <span className="font-medium text-[#172D2B]">
                      {formatINR(totalRental)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6D716B]">
                    <span>Refundable Deposit</span>
                    <span className="font-medium text-[#B18B35]">
                      {formatINR(totalDeposit)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#064442] pt-2 border-t border-[#E7DFCF]">
                    <span>Total Payable</span>
                    <span>{formatINR(grandTotal)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full h-12 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] shadow-md transition-colors cursor-pointer"
                >
                  Confirm Demo Booking
                </button>

                <p className="mt-3 flex items-center gap-2 text-[11px] text-[#6D716B]">
                  <ShieldCheck className="h-4 w-4 text-[#B18B35] shrink-0" />
                  <span>
                    Zero hidden charges. Dry cleaning included with every rental.
                  </span>
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
