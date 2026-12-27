"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  CalendarDays,
  Store,
  User,
  Phone,
  Mail,
  ClipboardList,
  Download,
  ShieldCheck,
  Clock,
  Headphones,
  Info,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";
import { BRAND } from "@/data/site";
import { formatINR } from "@/lib/utils";
import { CheckoutProgress } from "@/components/booking/CheckoutProgress";

const SAMPLE_PREVIEW_BOOKING = {
  isPreview: true,
  bookingId: "RBK-20270115-0047",
  productName: "Royal Bridal Lehenga",
  productImage: "/images/products/royal-bridal-lehenga.jpg",
  sku: "RBSL-001",
  size: "M",
  duration: 3,
  eventType: "Wedding",
  pickupDateLabel: "15 Jan 2027 (Fri)",
  pickupShort: "15 Jan 2027",
  returnDateLabel: "18 Jan 2027 (Mon)",
  returnShort: "18 Jan 2027",
  pickupTimeWindow: "(10:00 AM – 7:00 PM)",
  pickupMethod: "Store Pickup & Return",
  storeLocation: "Ranisa By Sonal Jain, Vadodara, Gujarat.",
  rentalPrice: 4999,
  deliveryCharges: 0,
  securityDeposit: 2000,
  totalPaid: 6999,
  customerName: "Priya Sharma",
  customerPhone: "+91 98765 43210",
  customerEmail: "priya.sharma@gmail.com",
};

function HangerMiniIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4.5 w-4.5 text-[#064442]"
      aria-hidden="true"
    >
      <path
        d="M12 8C12 6.5 13 5.5 14.3 5.5C15.5 5.5 16.3 6.3 16.3 7.3C16.3 8.4 15.4 9 14.3 9.3C13 9.6 12 10.2 12 11.4V12"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M12 12L3.8 17.4C3 17.9 3.4 19.2 4.4 19.2H19.6C20.6 19.2 21 17.9 20.2 17.4L12 12Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DressMiniIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5 text-[#B18B35]"
      aria-hidden="true"
    >
      <path
        d="M9.5 4.2H14.5L13.5 7.8L15.2 9.8H8.8L10.5 7.8L9.5 4.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 9.8L5 19.2C4.7 19.8 5.2 20.4 5.9 20.4H18.1C18.8 20.4 19.3 19.8 19 19.2L15.2 9.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function formatDateLong(isoDate: string): { long: string; short: string } {
  try {
    const dt = new Date(`${isoDate}T00:00:00`);
    const day = dt.getDate().toString().padStart(2, "0");
    const month = dt.toLocaleString("en-IN", { month: "short" });
    const year = dt.getFullYear();
    const weekday = dt.toLocaleString("en-IN", { weekday: "short" });
    return {
      long: `${day} ${month} ${year} (${weekday})`,
      short: `${day} ${month} ${year}`,
    };
  } catch {
    return { long: isoDate, short: isoDate };
  }
}

export default function BookingConfirmationPage() {
  const mounted = useMounted();
  const bookings = useRanisaStore((s) => s.bookings);
  const [copied, setCopied] = useState(false);

  const data = useMemo(() => {
    const latest = mounted && bookings.length > 0 ? bookings[0] : null;
    const item = latest?.items[0];
    if (!latest || !item) return SAMPLE_PREVIEW_BOOKING;

    const pickup = formatDateLong(item.pickupDate);
    const ret = formatDateLong(item.returnDate);

    return {
      isPreview: true,
      bookingId: latest.bookingRef,
      productName: item.productName,
      productImage: item.productImage,
      sku: "RBSL-001",
      size: item.size,
      duration: item.duration,
      eventType: "Wedding",
      pickupDateLabel: pickup.long,
      pickupShort: pickup.short,
      returnDateLabel: ret.long,
      returnShort: ret.short,
      pickupTimeWindow: "(10:00 AM – 7:00 PM)",
      pickupMethod:
        latest.deliveryMethod === "boutique-pickup"
          ? "Store Pickup & Return"
          : "Doorstep Delivery & Return",
      storeLocation: "Ranisa By Sonal Jain, Vadodara, Gujarat.",
      rentalPrice: latest.totalRental,
      deliveryCharges: 0,
      securityDeposit: latest.totalDeposit,
      totalPaid: latest.grandTotal,
      customerName: latest.customerName,
      customerPhone: latest.customerPhone,
      customerEmail: latest.customerEmail,
    };
  }, [mounted, bookings]);

  const handleCopyBookingId = async () => {
    try {
      await navigator.clipboard.writeText(data.bookingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadInvoice = () => {
    const invoiceHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Invoice ${data.bookingId} — ${BRAND.fullName}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #172D2B; margin: 0; padding: 36px; background: #fff; }
  .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #B18B35; padding-bottom: 18px; margin-bottom: 24px; }
  .brand { font-family: Georgia, serif; font-size: 24px; color: #064442; font-weight: bold; letter-spacing: 2px; }
  .sub { font-size: 11px; color: #B18B35; letter-spacing: 3px; text-transform: uppercase; margin-top: 2px; }
  .meta { text-align: right; font-size: 13px; color: #6D716B; }
  .badge { display: inline-block; background: #E9F6EE; color: #159447; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px; margin-top: 6px; }
  h2 { font-family: Georgia, serif; font-size: 16px; color: #064442; margin: 22px 0 10px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 13px; background: #FBF8F0; border: 1px solid #E7DFCF; border-radius: 10px; padding: 14px 16px; }
  table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
  th { text-align: left; border-bottom: 1px solid #E7DFCF; padding: 10px 8px; color: #064442; }
  td { border-bottom: 1px solid #F0EAE0; padding: 10px 8px; }
  .total-row td { font-weight: bold; font-size: 15px; color: #064442; border-top: 2px solid #064442; border-bottom: none; }
  .note { margin-top: 24px; font-size: 11px; color: #6D716B; border-top: 1px solid #E7DFCF; padding-top: 12px; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">RANISA</div>
      <div class="sub">BY SONAL JAIN</div>
      <div style="font-size:12px;color:#6D716B;margin-top:8px;">${BRAND.location} • ${BRAND.phone} • ${BRAND.email}</div>
    </div>
    <div class="meta">
      <div><strong>Booking ID:</strong> ${data.bookingId}</div>
      <div>${data.pickupMethod}</div>
      <div class="badge">Preview Invoice Summary</div>
    </div>
  </div>
  <h2>Customer & Rental Schedule</h2>
  <div class="grid">
    <div>
      <div><strong>Customer:</strong> ${data.customerName}</div>
      <div><strong>Mobile:</strong> ${data.customerPhone}</div>
      <div><strong>Email:</strong> ${data.customerEmail}</div>
    </div>
    <div>
      <div><strong>Pickup Date:</strong> ${data.pickupDateLabel} ${data.pickupTimeWindow}</div>
      <div><strong>Return Date:</strong> ${data.returnDateLabel} ${data.pickupTimeWindow}</div>
      <div><strong>Event Type:</strong> ${data.eventType}</div>
    </div>
  </div>
  <h2>Outfit & Payment Breakdown</h2>
  <table>
    <thead>
      <tr><th>Description</th><th>Details</th><th style="text-align:right;">Amount</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>${data.productName}</td>
        <td>SKU: ${data.sku} • Size: ${data.size} • ${data.duration} Days</td>
        <td style="text-align:right;">${formatINR(data.rentalPrice)}</td>
      </tr>
      <tr>
        <td>Delivery Charges</td>
        <td>${data.pickupMethod}</td>
        <td style="text-align:right;">${formatINR(data.deliveryCharges)}</td>
      </tr>
      <tr>
        <td>Security Deposit (Refundable)</td>
        <td>Refundable upon inspection after return</td>
        <td style="text-align:right;">${formatINR(data.securityDeposit)}</td>
      </tr>
      <tr class="total-row">
        <td colspan="2">Total Amount</td>
        <td style="text-align:right;">${formatINR(data.totalPaid)}</td>
      </tr>
    </tbody>
  </table>
  <div class="note">
    Note: This printable invoice was generated from your browser preview booking summary. Save as PDF via the Print dialog. For official GST invoices, connect the live billing backend.
  </div>
</body>
</html>`;

    const win = window.open("", "_blank", "width=820,height=900");
    if (!win) return;
    win.document.write(invoiceHtml);
    win.document.close();
    win.focus();
    win.print();
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Ranisa By Sonal Jain! I have a booking query regarding:\n• Booking ID: ${data.bookingId}\n• Outfit: ${data.productName} (Size ${data.size})\n• Pickup: ${data.pickupShort}\n• Return: ${data.returnShort}`
  );
  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${whatsappMessage}`;

  const progressSteps = [
    { num: 1, label: "Select Outfit", status: "done" as const },
    { num: 2, label: "Your Details", status: "done" as const },
    { num: 3, label: "Review & Payment", status: "done" as const },
    { num: 4, label: "Booking Confirmed", status: "active" as const },
  ];

  const confettiPieces = [
    { x: -64, y: -18, r: 22, c: "#B18B35" },
    { x: -48, y: -44, r: -18, c: "#D4B86A" },
    { x: 52, y: -40, r: 30, c: "#B18B35" },
    { x: 66, y: -10, r: -25, c: "#D4B86A" },
    { x: -58, y: 20, r: 15, c: "#D4B86A" },
    { x: 56, y: 24, r: -35, c: "#B18B35" },
  ];

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-8 sm:py-10 lg:py-12 overflow-x-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        {/* 4-Step Progress Indicator */}
        <CheckoutProgress currentStep={4} className="mb-6 sm:mb-8" />

        {/* Success Hero Area */}
        <section className="text-center mb-10 sm:mb-12">
          <div className="relative inline-flex items-center justify-center mb-5">
            {/* Subtle gold confetti accents */}
            {confettiPieces.map((p, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ opacity: 0.9, scale: 1, x: p.x, y: p.y, rotate: p.r }}
                transition={{
                  duration: 0.65,
                  delay: 0.15 + idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden="true"
                className="pointer-events-none absolute h-2 w-2 rounded-[2px]"
                style={{ backgroundColor: p.c }}
              />
            ))}

            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-[#159447] text-white flex items-center justify-center shadow-[0_10px_28px_rgba(21,148,71,0.28)] ring-8 ring-[#159447]/12"
            >
              <Check className="h-10 w-10 sm:h-12 sm:w-12" strokeWidth={2.75} />
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#064442] leading-tight"
          >
            Booking Confirmed!
          </motion.h1>

          <p className="mt-2.5 text-sm sm:text-base text-[#172D2B]">
            Your outfit has been successfully booked.
          </p>
          <p className="mt-0.5 text-sm sm:text-base text-[#6D716B]">
            We&apos;re excited to be a part of your special occasion! ✨
          </p>

          {/* Booking ID Pill with Copy Button */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-5 inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#E9F6EE] border border-[#159447]/30 max-w-full"
          >
            <span className="text-xs sm:text-sm font-medium text-[#172D2B] break-all">
              Booking ID:{" "}
              <strong className="font-semibold text-[#064442] tracking-wide">
                {data.bookingId}
              </strong>
            </span>
            <button
              type="button"
              onClick={handleCopyBookingId}
              aria-label="Copy booking ID"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#159447] hover:text-[#064442] transition-colors shrink-0 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied && <span>Copied!</span>}
            </button>
          </motion.div>

          {/* Transparent preview note when no real payment gateway is wired */}
          {data.isPreview && (
            <p className="mt-3 text-[11px] text-[#6D716B] flex items-center justify-center gap-1.5">
              <Info className="h-3.5 w-3.5 text-[#B18B35]" />
              <span>
                UI preview mode — live payment verification is required before
                confirming real bookings in production.
              </span>
            </p>
          )}
        </section>

        {/* Main Two-Column Content (~65% / ~35%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-5">
            {/* Booking Details Card */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              aria-label="Booking Details"
              className="bg-white rounded-xl border border-[#E7DFCF] shadow-[0_2px_14px_rgba(6,68,66,0.04)] overflow-hidden"
            >
              <div className="flex items-center gap-2.5 px-5 sm:px-6 py-4 border-b border-[#E7DFCF]">
                <CalendarDays
                  className="h-5 w-5 text-[#B18B35]"
                  strokeWidth={1.8}
                />
                <h2 className="font-display text-lg sm:text-xl font-semibold text-[#064442]">
                  Booking Details
                </h2>
              </div>

              {/* Product Row */}
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="relative w-full sm:w-[220px] xl:w-[260px] h-[220px] sm:h-[150px] xl:h-[160px] rounded-xl overflow-hidden bg-[#F5EFE0] border border-[#E7DFCF] shrink-0">
                  <Image
                    src={data.productImage}
                    alt={data.productName}
                    fill
                    sizes="(max-width: 640px) 100vw, 260px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl sm:text-[1.4rem] font-semibold text-[#172D2B]">
                    {data.productName}
                  </h3>
                  <div className="mt-2.5 space-y-1 text-sm text-[#6D716B]">
                    <p>
                      SKU:{" "}
                      <span className="font-medium text-[#172D2B]">
                        {data.sku}
                      </span>
                    </p>
                    <p>
                      Size:{" "}
                      <span className="font-medium text-[#172D2B]">
                        {data.size}
                      </span>
                    </p>
                    <p>
                      Rental Duration:{" "}
                      <span className="font-medium text-[#172D2B]">
                        {data.duration} Days
                      </span>
                    </p>
                    <p>
                      Event Type:{" "}
                      <span className="font-medium text-[#172D2B]">
                        {data.eventType}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Highlighted Payment Summary Box */}
                <div className="sm:w-[175px] shrink-0 rounded-xl bg-[#E9F6EE] border border-[#159447]/25 p-4 text-center">
                  <p className="text-xs font-medium text-[#6D716B]">
                    Total Paid
                  </p>
                  <p className="mt-1 font-display text-2xl sm:text-[1.7rem] font-bold text-[#159447]">
                    {formatINR(data.totalPaid)}
                  </p>
                  <span className="mt-2.5 inline-flex items-center justify-center gap-1 w-full py-1.5 px-2.5 rounded-full bg-[#159447] text-white text-[11px] font-semibold whitespace-nowrap">
                    <Check className="h-3 w-3" strokeWidth={3} />
                    <span>Payment Successful</span>
                  </span>
                </div>
              </div>

              {/* Dates Row */}
              <div className="px-5 sm:px-6 py-4 border-t border-[#E7DFCF] bg-[#FFFDF8] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0">
                <div className="flex items-start gap-2.5 sm:pr-4">
                  <CalendarDays className="h-4 w-4 text-[#B18B35] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                      Pickup Date
                    </p>
                    <p className="text-sm font-semibold text-[#172D2B] mt-1.5">
                      {data.pickupDateLabel}
                    </p>
                    <p className="text-xs text-[#6D716B] mt-0.5">
                      {data.pickupTimeWindow}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:border-l sm:border-[#E7DFCF] sm:px-4">
                  <CalendarDays className="h-4 w-4 text-[#B18B35] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                      Return Date
                    </p>
                    <p className="text-sm font-semibold text-[#172D2B] mt-1.5">
                      {data.returnDateLabel}
                    </p>
                    <p className="text-xs text-[#6D716B] mt-0.5">
                      {data.pickupTimeWindow}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:border-l sm:border-[#E7DFCF] sm:pl-4">
                  <Store className="h-4 w-4 text-[#B18B35] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                      Pickup / Return
                    </p>
                    <p className="text-sm font-semibold text-[#172D2B] mt-1.5">
                      {data.pickupMethod}
                    </p>
                    <p className="text-xs text-[#6D716B] mt-0.5">
                      {data.storeLocation}
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Customer Details Card */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              aria-label="Customer Details"
              className="bg-white rounded-xl border border-[#E7DFCF] shadow-[0_2px_14px_rgba(6,68,66,0.04)] overflow-hidden"
            >
              <div className="flex items-center gap-2.5 px-5 sm:px-6 py-4 border-b border-[#E7DFCF]">
                <User className="h-5 w-5 text-[#B18B35]" strokeWidth={1.8} />
                <h2 className="font-display text-lg sm:text-xl font-semibold text-[#064442]">
                  Customer Details
                </h2>
              </div>

              <div className="px-5 sm:px-6 py-5 grid grid-cols-1 sm:grid-cols-[0.9fr_1fr_1.45fr] gap-4 sm:gap-0 items-center">
                <div className="flex items-start gap-2.5 sm:pr-4">
                  <User className="h-4 w-4 text-[#064442] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                      Name
                    </p>
                    <p className="text-sm font-semibold text-[#172D2B] mt-1.5 whitespace-nowrap">
                      {data.customerName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:border-l sm:border-[#E7DFCF] sm:px-4">
                  <Phone className="h-4 w-4 text-[#064442] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                      Mobile
                    </p>
                    <p className="text-sm font-semibold text-[#172D2B] mt-1.5 whitespace-nowrap">
                      {data.customerPhone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:border-l sm:border-[#E7DFCF] sm:pl-4">
                  <Mail className="h-4 w-4 text-[#064442] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#6D716B] leading-none">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-[#172D2B] mt-1.5 break-all sm:break-normal sm:whitespace-nowrap">
                      {data.customerEmail}
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>

          {/* RIGHT COLUMN */}
          <aside className="lg:col-span-4 space-y-5">
            {/* Next Steps Timeline Card */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              aria-label="Next Steps"
              className="bg-white rounded-xl border border-[#E7DFCF] shadow-[0_2px_14px_rgba(6,68,66,0.04)] overflow-hidden"
            >
              <div className="flex items-center gap-2.5 px-5 sm:px-6 py-4 border-b border-[#E7DFCF]">
                <ClipboardList
                  className="h-5 w-5 text-[#B18B35]"
                  strokeWidth={1.8}
                />
                <h2 className="font-display text-lg sm:text-xl font-semibold text-[#064442]">
                  Next Steps
                </h2>
              </div>

              <div className="p-5 sm:p-6">
                <ol className="relative space-y-6">
                  {/* Gold connecting timeline line */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[19px] top-5 bottom-5 w-[1.5px] bg-[#B18B35]/55"
                  />

                  {[
                    {
                      title: "Visit Our Store for Pickup",
                      desc: `Collect your outfit on ${data.pickupShort}.`,
                      icon: "store" as const,
                    },
                    {
                      title: "Enjoy Your Event",
                      desc: "Wear your chosen outfit and look stunning!",
                      icon: "hanger" as const,
                    },
                    {
                      title: "Return on Time",
                      desc: `Return the outfit by ${data.returnShort}.`,
                      icon: "calendar" as const,
                    },
                  ].map((step) => (
                    <li key={step.title} className="relative flex items-start gap-4">
                      <span className="relative z-10 h-10 w-10 rounded-full bg-[#F3EAD3] border border-[#B18B35]/60 flex items-center justify-center shrink-0">
                        {step.icon === "store" && (
                          <Store className="h-4.5 w-4.5 text-[#064442]" />
                        )}
                        {step.icon === "hanger" && <HangerMiniIcon />}
                        {step.icon === "calendar" && (
                          <CalendarDays className="h-4.5 w-4.5 text-[#064442]" />
                        )}
                      </span>
                      <div className="pt-0.5">
                        <h3 className="text-sm sm:text-[15px] font-semibold text-[#064442]">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#6D716B] mt-0.5 leading-snug">
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.section>

            {/* Booking Action Card */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              aria-label="Booking Actions"
              className="bg-white rounded-xl border border-[#E7DFCF] shadow-[0_2px_14px_rgba(6,68,66,0.04)] p-5 space-y-3"
            >
              <button
                type="button"
                onClick={handleDownloadInvoice}
                className="w-full h-[50px] rounded-xl bg-[#064442] text-white text-sm sm:text-[15px] font-semibold hover:bg-[#0C5753] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Download className="h-4.5 w-4.5" />
                <span>Download Invoice</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-3 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] hover:border-[#159447] text-[#172D2B] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <FontAwesomeIcon
                    icon={faWhatsapp}
                    className="h-4 w-4 text-[#159447]"
                  />
                  <span>Contact on WhatsApp</span>
                </a>

                <Link
                  href="/collections"
                  className="h-11 px-3 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] hover:border-[#B18B35] text-[#064442] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <CalendarDays className="h-4 w-4 text-[#B18B35]" />
                  <span>Book Another Outfit</span>
                </Link>
              </div>
            </motion.section>
          </aside>
        </div>

        {/* Full-Width Bottom Information Strip */}
        <section
          aria-label="Rental Policies and Support"
          className="mt-7 sm:mt-8 bg-[#F5EFE0] rounded-xl border border-[#B18B35]/35 px-5 sm:px-8 py-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            <div className="flex items-start gap-3 lg:pr-5">
              <ShieldCheck className="h-5 w-5 text-[#B18B35] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-[#064442]">
                  Security Deposit
                </h3>
                <p className="text-xs text-[#6D716B] mt-0.5 leading-snug">
                  {formatINR(data.securityDeposit)} (Refundable)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 lg:border-l lg:border-[#B18B35]/35 lg:px-5">
              <span className="shrink-0 mt-0.5">
                <DressMiniIcon />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#064442]">
                  Return Condition
                </h3>
                <p className="text-xs text-[#6D716B] mt-0.5 leading-snug">
                  Outfit should be returned in the same condition.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 lg:border-l lg:border-[#B18B35]/35 lg:px-5">
              <Clock className="h-5 w-5 text-[#B18B35] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-[#064442]">
                  Late Return
                </h3>
                <p className="text-xs text-[#6D716B] mt-0.5 leading-snug">
                  Additional charges may apply for delayed returns.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 lg:border-l lg:border-[#B18B35]/35 lg:pl-5">
              <Headphones className="h-5 w-5 text-[#B18B35] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-[#064442]">
                  Need Help?
                </h3>
                <p className="text-xs text-[#6D716B] mt-0.5 leading-snug">
                  Call us at {BRAND.phone} or WhatsApp anytime.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
