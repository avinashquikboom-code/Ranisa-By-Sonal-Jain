"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2, ArrowRight, ShieldCheck } from "lucide-react";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";
import { formatINR } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function CartPage() {
  const mounted = useMounted();
  const cart = useRanisaStore((s) => s.cart);
  const removeFromCart = useRanisaStore((s) => s.removeFromCart);

  const items = mounted ? cart : [];
  const totalRental = items.reduce((sum, i) => sum + i.rentalPrice, 0);
  const totalDeposit = items.reduce((sum, i) => sum + i.securityDeposit, 0);
  const grandTotal = totalRental + totalDeposit;

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <SectionHeading
          title="Your Rental Bag"
          subtitle="Review your selected outfits, sizes, event dates, and refundable deposits."
        />

        {items.length === 0 ? (
          <div className="max-w-lg mx-auto bg-white rounded-3xl border border-[#E7DFCF] p-10 text-center shadow-xs">
            <div className="h-14 w-14 rounded-full bg-[#F3EAD3] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="h-6 w-6 text-[#B18B35]" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#064442]">
              Your rental bag is empty
            </h3>
            <p className="mt-2 text-sm text-[#6D716B]">
              Choose your dream outfit, pick your event dates, and reserve it
              before someone else does.
            </p>
            <Link
              href="/collections"
              className="mt-6 inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753]"
            >
              <span>Browse Collections</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E7DFCF] p-4 sm:p-5 flex gap-4 shadow-xs"
                >
                  <Link
                    href={`/product/${item.productSlug}`}
                    className="relative w-24 sm:w-28 aspect-[3/4] rounded-xl overflow-hidden bg-[#F5EFE0] shrink-0"
                  >
                    <Image
                      src={item.productImage}
                      alt={item.productName}
                      fill
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.productSlug}`}
                          className="font-display text-lg font-semibold text-[#064442] hover:underline truncate"
                        >
                          {item.productName}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="text-[#6D716B] hover:text-red-700 p-1 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm text-[#6D716B]">
                        <span>
                          Size:{" "}
                          <strong className="text-[#172D2B]">{item.size}</strong>
                        </span>
                        <span>
                          Duration:{" "}
                          <strong className="text-[#172D2B]">
                            {item.duration} Days
                          </strong>
                        </span>
                      </div>

                      <div className="mt-2 text-xs text-[#6D716B] bg-[#FBF8F0] rounded-lg p-2.5 inline-flex flex-wrap gap-x-4 gap-y-1 border border-[#E7DFCF]">
                        <span>
                          Pickup:{" "}
                          <strong className="text-[#064442]">
                            {item.pickupDate}
                          </strong>
                        </span>
                        <span>
                          Event:{" "}
                          <strong className="text-[#B18B35]">
                            {item.eventDate}
                          </strong>
                        </span>
                        <span>
                          Return:{" "}
                          <strong className="text-[#064442]">
                            {item.returnDate}
                          </strong>
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E7DFCF]/70 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-[#6D716B]">
                        Security Deposit:{" "}
                        <strong className="text-[#B18B35]">
                          {formatINR(item.securityDeposit)}
                        </strong>{" "}
                        (Refundable)
                      </span>
                      <span className="text-lg font-bold text-[#064442]">
                        {formatINR(item.rentalPrice)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 bg-white rounded-3xl border border-[#E7DFCF] p-6 shadow-xs">
                <h2 className="font-display text-xl font-semibold text-[#064442] pb-3 mb-4 border-b border-[#E7DFCF]">
                  Booking Summary
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-[#6D716B]">
                    <span>Total Rental ({items.length} outfit{items.length > 1 ? "s" : ""})</span>
                    <span className="font-medium text-[#172D2B]">
                      {formatINR(totalRental)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6D716B]">
                    <span>Refundable Security Deposit</span>
                    <span className="font-medium text-[#B18B35]">
                      {formatINR(totalDeposit)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6D716B]">
                    <span>Professional Dry-Cleaning</span>
                    <span className="font-medium text-[#064442]">Included</span>
                  </div>
                  <div className="pt-3 border-t border-[#E7DFCF] flex justify-between text-base font-bold text-[#064442]">
                    <span>Total Payable</span>
                    <span>{formatINR(grandTotal)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="mt-6 w-full h-12 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <p className="mt-4 flex items-center gap-2 text-[11px] text-[#6D716B]">
                  <ShieldCheck className="h-4 w-4 text-[#B18B35] shrink-0" />
                  <span>
                    Security deposit is fully refunded within 2–3 business days
                    after outfit inspection.
                  </span>
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
