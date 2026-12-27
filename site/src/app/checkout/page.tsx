"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Wallet,
  Check,
  FileText,
  Pencil,
  CalendarDays,
  User,
  Phone,
  Mail,
  Store,
  CreditCard,
  Landmark,
  ChevronRight,
  ShieldCheck,
  Info,
  Lock,
  ArrowLeft,
  ArrowRight,
  Smartphone,
  AlertCircle,
} from "lucide-react";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";
import { cn, formatINR } from "@/lib/utils";
import type { BookingRecord } from "@/types";
import { CheckoutProgress } from "@/components/booking/CheckoutProgress";

type PaymentOptionId = "upi" | "card" | "netbanking" | "wallets";

const paymentSchema = z
  .object({
    method: z.enum(["upi", "card", "netbanking", "wallets"]),
    upiId: z.string().optional(),
    cardNumber: z.string().optional(),
    cardExpiry: z.string().optional(),
    cardCvv: z.string().optional(),
    bank: z.string().optional(),
    wallet: z.string().optional(),
  })
  .superRefine((val, ctx) => {
    if (val.method === "upi") {
      if (!val.upiId || !val.upiId.includes("@")) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["upiId"],
          message: "Please enter a valid UPI ID (e.g. name@okicici).",
        });
      }
    }
    if (val.method === "card") {
      const digits = (val.cardNumber ?? "").replace(/\s+/g, "");
      if (digits.length < 12) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["cardNumber"],
          message: "Enter a valid card number.",
        });
      }
      if (!val.cardExpiry || val.cardExpiry.length < 4) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["cardExpiry"],
          message: "Enter expiry (MM/YY).",
        });
      }
      if (!val.cardCvv || val.cardCvv.length < 3) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["cardCvv"],
          message: "Enter 3–4 digit CVV.",
        });
      }
    }
  });

type PaymentFormValues = z.infer<typeof paymentSchema>;

const FALLBACK_BOOKING = {
  productName: "Royal Bridal Lehenga",
  productSlug: "royal-bridal-lehenga",
  productImage: "/images/products/royal-bridal-lehenga.jpg",
  sku: "RBSL-001",
  size: "M",
  duration: 3,
  pickupDateLabel: "15 Jan 2027 (Fri)",
  returnDateLabel: "18 Jan 2027 (Mon)",
  eventType: "Wedding",
  rentalPrice: 4999,
  deliveryCharges: 0,
  securityDeposit: 2000,
  customerName: "Priya Sharma",
  customerPhone: "+91 98765 43210",
  customerEmail: "priya.sharma@gmail.com",
  pickupMethod: "Store Pickup & Return",
};

function formatDateWithDay(isoDate: string): string {
  try {
    const dt = new Date(`${isoDate}T00:00:00`);
    const day = dt.getDate().toString().padStart(2, "0");
    const month = dt.toLocaleString("en-IN", { month: "short" });
    const year = dt.getFullYear();
    const weekday = dt.toLocaleString("en-IN", { weekday: "short" });
    return `${day} ${month} ${year} (${weekday})`;
  } catch {
    return isoDate;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const mounted = useMounted();
  const cart = useRanisaStore((s) => s.cart);
  const user = useRanisaStore((s) => s.user);
  const addBooking = useRanisaStore((s) => s.addBooking);
  const clearCart = useRanisaStore((s) => s.clearCart);

  const [showDepositInfo, setShowDepositInfo] = useState(false);
  const [gatewayNotice, setGatewayNotice] = useState<string | null>(null);

  const booking = useMemo(() => {
    const activeItem = mounted && cart.length > 0 ? cart[0] : null;
    if (!activeItem) return FALLBACK_BOOKING;
    return {
      productName: activeItem.productName,
      productSlug: activeItem.productSlug,
      productImage: activeItem.productImage,
      sku: "RBSL-001",
      size: activeItem.size,
      duration: activeItem.duration,
      pickupDateLabel: formatDateWithDay(activeItem.pickupDate),
      returnDateLabel: formatDateWithDay(activeItem.returnDate),
      eventType: "Wedding",
      rentalPrice: activeItem.rentalPrice,
      deliveryCharges: 0,
      securityDeposit: activeItem.securityDeposit,
      customerName: user?.name || FALLBACK_BOOKING.customerName,
      customerPhone: user?.phone || FALLBACK_BOOKING.customerPhone,
      customerEmail: user?.email || FALLBACK_BOOKING.customerEmail,
      pickupMethod: "Store Pickup & Return",
    };
  }, [mounted, cart, user]);

  // Dynamic total derived strictly from breakdown
  const totalPayable =
    booking.rentalPrice + booking.deliveryCharges + booking.securityDeposit;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      method: "upi",
      upiId: "",
      bank: "HDFC Bank",
      wallet: "Paytm",
    },
  });

  const selectedMethod = watch("method");

  const selectMethod = (method: PaymentOptionId) => {
    setValue("method", method, { shouldValidate: false });
    setGatewayNotice(null);
  };

  const onSubmit = (data: PaymentFormValues) => {
    const activeItem = mounted && cart.length > 0 ? cart[0] : null;
    const methodMap: Record<PaymentOptionId, BookingRecord["paymentMethod"]> = {
      upi: "upi",
      card: "card",
      netbanking: "card",
      wallets: "upi",
    };

    const record: BookingRecord = {
      id: `bk-${Date.now()}`,
      bookingRef: `RBK-${Math.floor(10000000 + Math.random() * 90000000)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: "Confirmed (Demo)",
      deliveryMethod: "boutique-pickup",
      paymentMethod: methodMap[data.method],
      customerName: booking.customerName,
      customerPhone: booking.customerPhone,
      customerEmail: booking.customerEmail,
      items: activeItem
        ? [activeItem]
        : [
            {
              id: "preview-item-1",
              productId: "prod-1",
              productSlug: booking.productSlug,
              productName: booking.productName,
              productImage: booking.productImage,
              size: booking.size as "S" | "M" | "L" | "XL",
              duration: booking.duration as 3 | 5 | 7,
              eventDate: "2027-01-16",
              pickupDate: "2027-01-15",
              returnDate: "2027-01-18",
              rentalPrice: booking.rentalPrice,
              securityDeposit: booking.securityDeposit,
            },
          ],
      totalRental: booking.rentalPrice,
      totalDeposit: booking.securityDeposit,
      grandTotal: totalPayable,
    };

    addBooking(record);
    clearCart();
    setGatewayNotice(null);
    router.push("/booking-confirmation");
  };

  const progressSteps = [
    { num: 1, label: "Select Outfit", status: "done" as const },
    { num: 2, label: "Your Details", status: "done" as const },
    { num: 3, label: "Review & Payment", status: "active" as const },
    { num: 4, label: "Booking Confirmed", status: "upcoming" as const },
  ];

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-8 sm:py-10 lg:py-12">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        {/* Progress Indicator */}
        <CheckoutProgress currentStep={3} className="mb-4 sm:mb-6" />

        {/* Heading */}
        <div className="flex items-start gap-3.5 mb-8">
          <div className="h-12 w-12 rounded-xl bg-[#F3EAD3] border border-[#B18B35]/35 flex items-center justify-center shrink-0 mt-0.5">
            <Wallet className="h-6 w-6 text-[#B18B35]" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold text-[#064442] leading-tight">
              Review &amp; Payment
            </h1>
            <p className="mt-1 text-sm text-[#6D716B]">
              Review your booking details and complete the payment to confirm.
            </p>
          </div>
        </div>

        {/* Main Two-Column Checkout Form (~65% / ~35%) */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* LEFT COLUMN (~65%) */}
            <div className="lg:col-span-8 space-y-5 lg:space-y-6">
              {/* Booking Details Card */}
              <section
                aria-label="Booking Details"
                className="bg-white rounded-xl border border-[#E7DFCF] shadow-[0_2px_12px_rgba(6,68,66,0.03)] overflow-hidden"
              >
                <div className="flex items-center gap-2.5 px-5 sm:px-6 py-4 border-b border-[#E7DFCF]">
                  <FileText
                    className="h-5 w-5 text-[#B18B35]"
                    strokeWidth={1.8}
                  />
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-[#064442]">
                    Booking Details
                  </h2>
                </div>

                {/* Product Info Row */}
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                  <div className="relative w-full sm:w-[192px] h-[220px] sm:h-[140px] rounded-lg overflow-hidden bg-[#F5EFE0] border border-[#E7DFCF] shrink-0">
                    <Image
                      src={booking.productImage}
                      alt={booking.productName}
                      fill
                      sizes="(max-width: 640px) 100vw, 192px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-xl sm:text-[1.4rem] font-semibold text-[#172D2B]">
                      {booking.productName}
                    </h3>
                    <div className="mt-2.5 space-y-1 text-sm text-[#6D716B]">
                      <p>
                        SKU:{" "}
                        <span className="font-medium text-[#172D2B]">
                          {booking.sku}
                        </span>
                      </p>
                      <p>
                        Size:{" "}
                        <span className="font-medium text-[#172D2B]">
                          {booking.size}
                        </span>
                      </p>
                      <p>
                        Rental Duration:{" "}
                        <span className="font-medium text-[#172D2B]">
                          {booking.duration} Days
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="sm:self-start">
                    <Link
                      href={`/product/${booking.productSlug}#booking`}
                      className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg border border-[#064442]/35 text-[#064442] text-xs sm:text-sm font-medium hover:bg-[#FBF8F0] hover:border-[#064442] transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Change</span>
                    </Link>
                  </div>
                </div>

                {/* Booking Dates Row */}
                <div className="px-5 sm:px-6 py-4 border-t border-[#E7DFCF] grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#FFFDF8]">
                  <div className="flex items-start gap-2.5">
                    <CalendarDays className="h-4 w-4 text-[#B18B35] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6D716B]">
                        Pickup Date
                      </p>
                      <p className="text-sm font-semibold text-[#172D2B] mt-0.5">
                        {booking.pickupDateLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:border-l sm:border-[#E7DFCF] sm:pl-5">
                    <CalendarDays className="h-4 w-4 text-[#B18B35] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6D716B]">
                        Return Date
                      </p>
                      <p className="text-sm font-semibold text-[#172D2B] mt-0.5">
                        {booking.returnDateLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:border-l sm:border-[#E7DFCF] sm:pl-5">
                    <CalendarDays className="h-4 w-4 text-[#B18B35] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6D716B]">
                        Event Type
                      </p>
                      <p className="text-sm font-semibold text-[#172D2B] mt-0.5">
                        {booking.eventType}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Customer Info Row */}
                <div className="px-5 sm:px-6 py-4 border-t border-[#E7DFCF] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[0.9fr_1fr_1.45fr_1.15fr] gap-4 xl:gap-0 items-center">
                  <div className="flex items-start gap-2.5 xl:pr-4">
                    <User className="h-4 w-4 text-[#B18B35] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                        Customer
                      </p>
                      <p className="text-sm font-semibold text-[#172D2B] mt-1.5 whitespace-nowrap">
                        {booking.customerName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 xl:border-l xl:border-[#E7DFCF] xl:px-4">
                    <Phone className="h-4 w-4 text-[#064442] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                        Mobile
                      </p>
                      <p className="text-sm font-semibold text-[#172D2B] mt-1.5 whitespace-nowrap">
                        {booking.customerPhone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 xl:border-l xl:border-[#E7DFCF] xl:px-4">
                    <Mail className="h-4 w-4 text-[#064442] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                        Email
                      </p>
                      <p className="text-sm font-semibold text-[#172D2B] mt-1.5 break-all sm:break-normal sm:whitespace-nowrap">
                        {booking.customerEmail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 xl:border-l xl:border-[#E7DFCF] xl:pl-4">
                    <Store className="h-4 w-4 text-[#064442] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                        Pickup / Return
                      </p>
                      <p className="text-sm font-semibold text-[#172D2B] mt-1.5 whitespace-nowrap">
                        {booking.pickupMethod}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Payment Method Card */}
              <section
                aria-label="Payment Method"
                className="bg-white rounded-xl border border-[#E7DFCF] shadow-[0_2px_12px_rgba(6,68,66,0.03)] overflow-hidden"
              >
                <div className="px-5 sm:px-6 py-4 border-b border-[#E7DFCF]">
                  <div className="flex items-center gap-2.5">
                    <CreditCard
                      className="h-5 w-5 text-[#B18B35]"
                      strokeWidth={1.8}
                    />
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[#064442]">
                      Payment Method
                    </h2>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#6D716B]">
                    Choose a payment method to confirm your booking.
                  </p>
                </div>

                <div className="p-5 sm:p-6 space-y-3.5">
                  {/* Option 1: Pay via UPI */}
                  <div
                    className={cn(
                      "rounded-xl border transition-all",
                      selectedMethod === "upi"
                        ? "border-[#064442] bg-[#F3F8F7]"
                        : "border-[#E7DFCF] bg-white hover:border-[#B18B35]/60"
                    )}
                  >
                    <label className="flex items-center justify-between gap-3 p-4 cursor-pointer">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <input
                          type="radio"
                          value="upi"
                          checked={selectedMethod === "upi"}
                          onChange={() => selectMethod("upi")}
                          className="h-4 w-4 accent-[#064442] shrink-0"
                        />
                        <Smartphone className="h-5 w-5 text-[#064442] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm sm:text-[15px] font-semibold text-[#172D2B]">
                            Pay via UPI
                          </p>
                          <p className="text-xs text-[#6D716B] mt-0.5">
                            Pay using Google Pay, PhonePe, Paytm or any UPI app
                          </p>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                        {["GPay", "PhonePe", "Paytm", "UPI"].map((b) => (
                          <span
                            key={b}
                            className="px-2 py-1 rounded border border-[#E7DFCF] bg-white text-[10px] font-semibold text-[#172D2B]"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </label>
                    {selectedMethod === "upi" && (
                      <div className="px-4 pb-4 pl-11">
                        <input
                          {...register("upiId")}
                          placeholder="Enter UPI ID (e.g. priya@okicici)"
                          className="w-full max-w-sm h-10 px-3.5 rounded-lg border border-[#E7DFCF] bg-white text-sm text-[#172D2B] focus:outline-none focus:border-[#064442]"
                        />
                        {errors.upiId && (
                          <p className="mt-1 text-xs text-red-700">
                            {errors.upiId.message}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Option 2: Credit / Debit Card */}
                  <div
                    className={cn(
                      "rounded-xl border transition-all",
                      selectedMethod === "card"
                        ? "border-[#064442] bg-[#F3F8F7]"
                        : "border-[#E7DFCF] bg-white hover:border-[#B18B35]/60"
                    )}
                  >
                    <label className="flex items-center justify-between gap-3 p-4 cursor-pointer">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <input
                          type="radio"
                          value="card"
                          checked={selectedMethod === "card"}
                          onChange={() => selectMethod("card")}
                          className="h-4 w-4 accent-[#064442] shrink-0"
                        />
                        <CreditCard className="h-5 w-5 text-[#064442] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm sm:text-[15px] font-semibold text-[#172D2B]">
                            Credit / Debit Card
                          </p>
                          <p className="text-xs text-[#6D716B] mt-0.5">
                            Pay securely using Visa, MasterCard, Rupay, etc.
                          </p>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                        {["VISA", "MC", "RuPay"].map((b) => (
                          <span
                            key={b}
                            className="px-2 py-1 rounded border border-[#E7DFCF] bg-white text-[10px] font-bold text-[#064442]"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </label>
                    {selectedMethod === "card" && (
                      <div className="px-4 pb-4 pl-11 grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-lg">
                        <input
                          {...register("cardNumber")}
                          placeholder="Card Number"
                          className="sm:col-span-3 h-10 px-3.5 rounded-lg border border-[#E7DFCF] bg-white text-sm focus:outline-none focus:border-[#064442]"
                        />
                        <input
                          {...register("cardExpiry")}
                          placeholder="MM/YY"
                          className="sm:col-span-2 h-10 px-3.5 rounded-lg border border-[#E7DFCF] bg-white text-sm focus:outline-none focus:border-[#064442]"
                        />
                        <input
                          {...register("cardCvv")}
                          placeholder="CVV"
                          maxLength={4}
                          className="h-10 px-3.5 rounded-lg border border-[#E7DFCF] bg-white text-sm focus:outline-none focus:border-[#064442]"
                        />
                        {(errors.cardNumber ||
                          errors.cardExpiry ||
                          errors.cardCvv) && (
                          <p className="sm:col-span-3 text-xs text-red-700">
                            {errors.cardNumber?.message ||
                              errors.cardExpiry?.message ||
                              errors.cardCvv?.message}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Option 3: Net Banking */}
                  <div
                    className={cn(
                      "rounded-xl border transition-all",
                      selectedMethod === "netbanking"
                        ? "border-[#064442] bg-[#F3F8F7]"
                        : "border-[#E7DFCF] bg-white hover:border-[#B18B35]/60"
                    )}
                  >
                    <label className="flex items-center justify-between gap-3 p-4 cursor-pointer">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <input
                          type="radio"
                          value="netbanking"
                          checked={selectedMethod === "netbanking"}
                          onChange={() => selectMethod("netbanking")}
                          className="h-4 w-4 accent-[#064442] shrink-0"
                        />
                        <Landmark className="h-5 w-5 text-[#064442] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm sm:text-[15px] font-semibold text-[#172D2B]">
                            Net Banking
                          </p>
                          <p className="text-xs text-[#6D716B] mt-0.5">
                            Pay through your bank account
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#6D716B] shrink-0" />
                    </label>
                    {selectedMethod === "netbanking" && (
                      <div className="px-4 pb-4 pl-11">
                        <select
                          {...register("bank")}
                          className="w-full max-w-sm h-10 px-3.5 rounded-lg border border-[#E7DFCF] bg-white text-sm text-[#172D2B]"
                        >
                          <option>HDFC Bank</option>
                          <option>ICICI Bank</option>
                          <option>State Bank of India</option>
                          <option>Axis Bank</option>
                          <option>Kotak Mahindra Bank</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Option 4: Wallets */}
                  <div
                    className={cn(
                      "rounded-xl border transition-all",
                      selectedMethod === "wallets"
                        ? "border-[#064442] bg-[#F3F8F7]"
                        : "border-[#E7DFCF] bg-white hover:border-[#B18B35]/60"
                    )}
                  >
                    <label className="flex items-center justify-between gap-3 p-4 cursor-pointer">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <input
                          type="radio"
                          value="wallets"
                          checked={selectedMethod === "wallets"}
                          onChange={() => selectMethod("wallets")}
                          className="h-4 w-4 accent-[#064442] shrink-0"
                        />
                        <Wallet className="h-5 w-5 text-[#064442] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm sm:text-[15px] font-semibold text-[#172D2B]">
                            Wallets
                          </p>
                          <p className="text-xs text-[#6D716B] mt-0.5">
                            Pay using Paytm, Amazon Pay and other wallets
                          </p>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                        {["Paytm", "Amazon Pay"].map((b) => (
                          <span
                            key={b}
                            className="px-2 py-1 rounded border border-[#E7DFCF] bg-white text-[10px] font-semibold text-[#172D2B]"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </label>
                    {selectedMethod === "wallets" && (
                      <div className="px-4 pb-4 pl-11">
                        <select
                          {...register("wallet")}
                          className="w-full max-w-sm h-10 px-3.5 rounded-lg border border-[#E7DFCF] bg-white text-sm text-[#172D2B]"
                        >
                          <option>Paytm Wallet</option>
                          <option>Amazon Pay</option>
                          <option>PhonePe Wallet</option>
                          <option>MobiKwik</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN (~35%) */}
            <aside className="lg:col-span-4 space-y-5 lg:space-y-6">
              {/* Price Summary Card */}
              <div className="bg-white rounded-xl border border-[#E7DFCF] shadow-[0_2px_12px_rgba(6,68,66,0.04)] overflow-hidden">
                <div className="flex items-center gap-2.5 px-5 sm:px-6 py-4 border-b border-[#E7DFCF]">
                  <ShieldCheck
                    className="h-5 w-5 text-[#B18B35]"
                    strokeWidth={1.8}
                  />
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-[#064442]">
                    Price Summary
                  </h2>
                </div>

                <div className="p-5 sm:p-6 space-y-3.5">
                  <div className="flex items-center justify-between text-sm text-[#6D716B]">
                    <span>Rental Price ({booking.duration} Days)</span>
                    <span className="font-medium text-[#172D2B]">
                      {formatINR(booking.rentalPrice)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-[#6D716B]">
                    <span>Delivery Charges</span>
                    <span className="font-medium text-[#172D2B]">
                      {formatINR(booking.deliveryCharges)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-[#6D716B]">
                    <span className="inline-flex items-center gap-1.5">
                      <span>Security Deposit (Refundable)</span>
                      <button
                        type="button"
                        onClick={() => setShowDepositInfo((v) => !v)}
                        aria-label="Security deposit details"
                        className="text-[#B18B35] hover:text-[#064442] cursor-pointer"
                      >
                        <Info className="h-3.5 w-3.5" />
                      </button>
                    </span>
                    <span className="font-medium text-[#172D2B]">
                      {formatINR(booking.securityDeposit)}
                    </span>
                  </div>

                  {showDepositInfo && (
                    <p className="text-xs text-[#6D716B] bg-[#FBF8F0] border border-[#E7DFCF] rounded-lg p-2.5">
                      Refunded within 2–3 business days after boutique quality
                      inspection on return.
                    </p>
                  )}

                  <div className="pt-3.5 border-t border-[#E7DFCF] flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-semibold text-[#172D2B]">
                      Total Payable
                    </span>
                    <span className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#064442]">
                      {formatINR(totalPayable)}
                    </span>
                  </div>

                  {/* Pale gold Security Deposit info box */}
                  <div className="mt-2 rounded-xl bg-[#FBF3DF] border border-[#B18B35]/30 p-3.5 flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-[#B18B35] shrink-0 mt-0.5" />
                    <div className="text-xs leading-relaxed">
                      <p className="font-semibold text-[#064442]">
                        Security Deposit (Refundable)
                      </p>
                      <p className="text-[#6D716B] mt-0.5">
                        {formatINR(booking.securityDeposit)} will be returned
                        after the outfit is received in good condition (as per
                        rental policy).
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rental Policy Highlights Card */}
              <div className="bg-white rounded-xl border border-[#E7DFCF] shadow-[0_2px_12px_rgba(6,68,66,0.03)] overflow-hidden">
                <div className="flex items-center gap-2.5 px-5 sm:px-6 py-4 border-b border-[#E7DFCF]">
                  <FileText
                    className="h-5 w-5 text-[#B18B35]"
                    strokeWidth={1.8}
                  />
                  <h2 className="font-display text-lg font-semibold text-[#064442]">
                    Rental Policy Highlights
                  </h2>
                </div>

                <div className="p-5 sm:p-6">
                  <ul className="space-y-3 text-sm text-[#172D2B]">
                    {[
                      `Rental duration: ${booking.duration} Days (Pickup & Return).`,
                      "Security deposit is fully refundable.",
                      "Outfit must be returned in the same condition.",
                      "Any damage or major stain may attract additional charges.",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check
                          className="h-4 w-4 text-[#176B3A] shrink-0 mt-0.5"
                          strokeWidth={2.5}
                        />
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/policies/rental-policy"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#064442] hover:text-[#B18B35] transition-colors"
                  >
                    <span>View Full Rental Policy</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Pay & Book Now Button */}
              <button
                type="submit"
                className="w-full h-[60px] rounded-xl bg-[#064442] text-white font-semibold text-base shadow-md hover:bg-[#0C5753] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Lock className="h-4.5 w-4.5 text-[#D4B86A]" />
                <span>Pay &amp; Book Now</span>
                <span className="text-white/50">•</span>
                <span className="font-display text-lg font-bold">
                  {formatINR(totalPayable)}
                </span>
              </button>

              {gatewayNotice && (
                <div className="rounded-xl border border-[#B18B35]/50 bg-[#FBF3DF] p-3.5 flex items-start gap-2.5 text-xs text-[#172D2B] leading-relaxed">
                  <AlertCircle className="h-4 w-4 text-[#B18B35] shrink-0 mt-0.5" />
                  <p>{gatewayNotice}</p>
                </div>
              )}
            </aside>
          </div>
        </form>

        {/* Back to Details Button */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-white border border-[#172D2B]/30 text-[#172D2B] text-sm font-medium hover:border-[#064442] hover:text-[#064442] hover:bg-[#FBF8F0] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Details</span>
          </button>
        </div>
      </div>
    </div>
  );
}
