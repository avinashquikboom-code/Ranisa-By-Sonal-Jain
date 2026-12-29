"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  X,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  CheckCircle2,
  MapPin,
  Phone,
  AlertCircle,
  Loader2,
  CalendarPlus,
  Info,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import type { AppointmentRecord, Product } from "@/types";
import { BRAND } from "@/data/site";
import { useRanisaStore } from "@/store/useStore";
import {
  APPOINTMENT_TIME_SLOTS,
  getUnavailableSlotsForDate,
  isDateUnavailableForAppointment,
  submitAppointmentRequest,
} from "@/services/api";
import { cn } from "@/lib/utils";

interface BookAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  product: Product;
}

const appointmentSchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your full name."),
  customerPhone: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/\D/g, "").length >= 10,
      "Please enter a valid 10-digit mobile number."
    ),
  customerEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  notes: z.string().max(400, "Notes must be under 400 characters.").optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function downloadIcsInvite(appointment: AppointmentRecord) {
  const [hourMin, period] = appointment.timeSlot.split(" ");
  const [rawH, rawM] = hourMin.split(":").map(Number);
  let hour = rawH;
  if (period === "PM" && hour < 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;

  const dateCompact = appointment.appointmentDate.replace(/-/g, "");
  const startHH = String(hour).padStart(2, "0");
  const startMM = String(rawM).padStart(2, "0");
  const endHour = rawM + 30 >= 60 ? hour + 1 : hour;
  const endMin = (rawM + 30) % 60;
  const endHH = String(endHour).padStart(2, "0");
  const endMM = String(endMin).padStart(2, "0");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RANISA BY SONAL JAIN//Boutique Appointment//EN",
    "BEGIN:VEVENT",
    `UID:${appointment.referenceNumber}@ranisabysonaljain.com`,
    `DTSTAMP:${dateCompact}T060000Z`,
    `DTSTART:${dateCompact}T${startHH}${startMM}00`,
    `DTEND:${dateCompact}T${endHH}${endMM}00`,
    `SUMMARY:Boutique Outfit Trial - ${appointment.productName}`,
    `DESCRIPTION:Appointment Ref: ${appointment.referenceNumber}\\nOutfit: ${appointment.productName}\\nCustomer: ${appointment.customerName}\\nPhone: ${appointment.customerPhone}`,
    `LOCATION:RANISA BY SONAL JAIN, ${BRAND.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${appointment.referenceNumber}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export function BookAppointmentModal({
  open,
  onClose,
  product,
}: BookAppointmentModalProps) {
  const appointments = useRanisaStore((s) => s.appointments);
  const addAppointment = useRanisaStore((s) => s.addAppointment);

  const [today] = useState(() => startOfDay(new Date()));
  const [currentMonth, setCurrentMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [selectionError, setSelectionError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<AppointmentRecord | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      notes: "",
    },
  });

  // Lock background scroll and allow Escape key to close
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    return eachDayOfInterval({
      start: startOfWeek(monthStart),
      end: endOfWeek(monthEnd),
    });
  }, [currentMonth]);

  const blockedSlots = useMemo(() => {
    if (!selectedDate) return new Set<string>();
    return getUnavailableSlotsForDate(selectedDate, appointments, product.id);
  }, [selectedDate, appointments, product.id]);

  const handleClose = () => {
    onClose();
    // Reset confirmation view after exit animation so next open is fresh
    setTimeout(() => {
      setConfirmed(null);
      setSelectionError(null);
      setSubmitError(null);
      setSelectedSlot("");
      reset();
    }, 220);
  };

  const handleSelectDay = (day: Date) => {
    const iso = format(day, "yyyy-MM-dd");
    if (isBefore(startOfDay(day), today) || isDateUnavailableForAppointment(iso)) {
      return;
    }
    setSelectedDate(iso);
    setSelectedSlot("");
    setSelectionError(null);
    setSubmitError(null);
  };

  const onSubmit = async (formValues: AppointmentFormValues) => {
    setSubmitError(null);
    if (!selectedDate) {
      setSelectionError("Please select an appointment date.");
      return;
    }
    if (!selectedSlot) {
      setSelectionError("Please select an available time slot.");
      return;
    }
    setSelectionError(null);
    setSubmitting(true);

    try {
      const response = await submitAppointmentRequest(
        {
          productId: product.id,
          productName: product.name,
          productImage: product.images[0],
          productSlug: product.slug,
          appointmentDate: selectedDate,
          timeSlot: selectedSlot,
          customerName: formValues.customerName,
          customerPhone: formValues.customerPhone,
          customerEmail: formValues.customerEmail,
          notes: formValues.notes,
        },
        appointments
      );

      if (!response.success || !response.appointment) {
        setSubmitError(
          response.error ?? "Unable to save appointment. Please try again."
        );
        return;
      }

      addAppointment(response.appointment);
      setConfirmed(response.appointment);
    } catch {
      setSubmitError("Something went wrong while booking your appointment.");
    } finally {
      setSubmitting(false);
    }
  };

  const canGoPrevMonth = isBefore(
    startOfMonth(today),
    startOfMonth(currentMonth)
  );

  const formattedSelectedDate = selectedDate
    ? format(new Date(`${selectedDate}T00:00:00`), "dd MMM yyyy (EEE)")
    : "Select a date";

  const whatsappUrl = confirmed
    ? `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
        `Hello Ranisa By Sonal Jain! I have requested a boutique trial appointment:\nRef: ${confirmed.referenceNumber}\nOutfit: ${confirmed.productName}\nDate: ${confirmed.appointmentDate}\nTime: ${confirmed.timeSlot}\nName: ${confirmed.customerName}`
      )}`
    : BRAND.whatsappHref;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#064442]/55 backdrop-blur-xs"
          />

          {/* Modal on Desktop/Tablet, Bottom Sheet on Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full md:max-w-4xl max-h-[92dvh] bg-[#FBF8F0] rounded-t-3xl md:rounded-3xl border border-[#E7DFCF] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="shrink-0 bg-[#064442] text-white px-5 sm:px-7 py-4 sm:py-5 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="appointment-modal-title"
                  className="text-xl sm:text-2xl font-bold leading-tight"
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                >
                  Book Your Boutique Appointment
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/80">
                  Schedule a personal outfit trial at RANISA Boutique.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close appointment booking"
                className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              {confirmed ? (
                /* Success Confirmation View */
                <div className="max-w-xl mx-auto text-center space-y-5 py-2">
                  <div className="h-16 w-16 rounded-full bg-[#159447]/12 text-[#159447] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF3DF] border border-[#B18B35]/35 text-[11px] font-semibold text-[#B18B35]">
                      <Info className="h-3.5 w-3.5" />
                      Saved Locally — UI Preview Mode
                    </span>
                    <h3
                      className="mt-3 text-2xl sm:text-3xl font-bold text-[#064442]"
                      style={{
                        fontFamily: '"Playfair Display", Georgia, serif',
                      }}
                    >
                      Appointment Scheduled
                    </h3>
                    <p className="mt-1.5 text-sm text-[#6D716B]">
                      Reference:{" "}
                      <strong className="text-[#064442] font-semibold">
                        {confirmed.referenceNumber}
                      </strong>
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 text-left space-y-3 text-sm">
                    <div className="flex justify-between gap-3 border-b border-[#E7DFCF]/70 pb-2.5">
                      <span className="text-[#6D716B]">Customer</span>
                      <span className="font-semibold text-[#172D2B] text-right">
                        {confirmed.customerName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-[#E7DFCF]/70 pb-2.5">
                      <span className="text-[#6D716B]">Outfit</span>
                      <span className="font-semibold text-[#172D2B] text-right">
                        {confirmed.productName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-[#E7DFCF]/70 pb-2.5">
                      <span className="text-[#6D716B]">Date</span>
                      <span className="font-semibold text-[#064442] text-right">
                        {format(
                          new Date(`${confirmed.appointmentDate}T00:00:00`),
                          "dd MMM yyyy (EEE)"
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-[#E7DFCF]/70 pb-2.5">
                      <span className="text-[#6D716B]">Time</span>
                      <span className="font-semibold text-[#064442] text-right">
                        {confirmed.timeSlot}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3 border-b border-[#E7DFCF]/70 pb-2.5">
                      <span className="text-[#6D716B] inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#B18B35]" />
                        Boutique
                      </span>
                      <span className="font-medium text-[#172D2B] text-right">
                        RANISA BY SONAL JAIN, {BRAND.location}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[#6D716B] inline-flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-[#B18B35]" />
                        Contact
                      </span>
                      <a
                        href={BRAND.phoneHref}
                        className="font-semibold text-[#064442] hover:underline"
                      >
                        {BRAND.phone}
                      </a>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#6D716B] leading-relaxed">
                    Note: This appointment is saved locally in your browser
                    preview until the live booking backend API is connected.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => downloadIcsInvite(confirmed)}
                      className="h-11 px-4 rounded-xl bg-white border-[1.5px] border-[#064442] text-[#064442] text-sm font-semibold hover:bg-[#F3F8F7] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <CalendarPlus className="h-4 w-4 text-[#B18B35]" />
                      Add to Calendar
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-11 px-4 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <FontAwesomeIcon
                        icon={faWhatsapp}
                        className="h-4 w-4 text-[#D4B86A]"
                      />
                      Contact on WhatsApp
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="text-xs font-semibold text-[#6D716B] hover:text-[#064442] underline cursor-pointer pt-1"
                  >
                    Done
                  </button>
                </div>
              ) : (
                /* Booking Flow: Calendar + Slots + Customer Details */
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                  noValidate
                >
                  {/* Side-by-side on desktop, stacked on mobile */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
                    {/* Calendar Column */}
                    <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E7DFCF] p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-4">
                        <button
                          type="button"
                          disabled={!canGoPrevMonth}
                          onClick={() =>
                            setCurrentMonth((m) => subMonths(m, 1))
                          }
                          aria-label="Previous month"
                          className="h-8 w-8 rounded-full border border-[#E7DFCF] flex items-center justify-center text-[#064442] hover:bg-[#FBF8F0] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>

                        <h3 className="text-sm sm:text-base font-bold text-[#064442]">
                          {format(currentMonth, "MMMM yyyy")}
                        </h3>

                        <button
                          type="button"
                          onClick={() =>
                            setCurrentMonth((m) => addMonths(m, 1))
                          }
                          aria-label="Next month"
                          className="h-8 w-8 rounded-full border border-[#E7DFCF] flex items-center justify-center text-[#064442] hover:bg-[#FBF8F0] cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 mb-1.5">
                        {WEEKDAYS.map((day) => (
                          <span
                            key={day}
                            className="text-center text-[11px] font-semibold text-[#6D716B] py-1"
                          >
                            {day}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.map((day) => {
                          const iso = format(day, "yyyy-MM-dd");
                          const inMonth = isSameMonth(day, currentMonth);
                          const isPast = isBefore(startOfDay(day), today);
                          const isUnavailable = isDateUnavailableForAppointment(iso);
                          const disabled = !inMonth || isPast || isUnavailable;
                          const isSelected = selectedDate
                            ? isSameDay(day, new Date(`${selectedDate}T00:00:00`))
                            : false;
                          const todayFlag = isToday(day);

                          return (
                            <button
                              key={iso}
                              type="button"
                              disabled={disabled}
                              onClick={() => handleSelectDay(day)}
                              title={
                                !inMonth
                                  ? undefined
                                  : isUnavailable
                                    ? "Unavailable for appointments"
                                    : isPast
                                      ? "Past date"
                                      : format(day, "dd MMM yyyy")
                              }
                              className={cn(
                                "h-9 sm:h-10 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center justify-center relative",
                                !inMonth && "opacity-0 pointer-events-none",
                                inMonth &&
                                  isPast &&
                                  "text-[#6D716B]/40 cursor-not-allowed",
                                inMonth &&
                                  !isPast &&
                                  isUnavailable &&
                                  "text-[#D94B4B]/60 line-through bg-[#FDECEC]/60 cursor-not-allowed",
                                inMonth &&
                                  !disabled &&
                                  !isSelected &&
                                  "text-[#172D2B] hover:bg-[#F3EAD3] cursor-pointer",
                                todayFlag &&
                                  !isSelected &&
                                  "ring-1.5 ring-[#B18B35] font-bold text-[#064442]",
                                isSelected &&
                                  "bg-[#064442] text-white font-bold shadow-xs cursor-pointer"
                              )}
                            >
                              {format(day, "d")}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#E7DFCF] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#6D716B]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#064442]" />
                          Selected
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full ring-1.5 ring-[#B18B35]" />
                          Today
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#FDECEC] border border-[#D94B4B]/40" />
                          Unavailable
                        </span>
                      </div>
                    </div>

                    {/* Time Slots Column */}
                    <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E7DFCF] p-4 sm:p-5 flex flex-col">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-sm sm:text-base font-bold text-[#064442] inline-flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-[#B18B35]" />
                          Available Time Slots
                        </h3>
                        <span className="text-[11px] font-medium text-[#6D716B]">
                          {selectedDate ? formattedSelectedDate : "Pick date first"}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6D716B] mb-3.5">
                        Store hours: Monday to Sunday, 11:00 AM – 8:30 PM.
                      </p>

                      {!selectedDate ? (
                        <div className="flex-1 min-h-[180px] rounded-xl border border-dashed border-[#E7DFCF] bg-[#FBF8F0] flex flex-col items-center justify-center p-6 text-center">
                          <CalendarDays className="h-8 w-8 text-[#B18B35] mb-2" />
                          <p className="text-sm font-semibold text-[#064442]">
                            Select a date to view slots
                          </p>
                          <p className="text-xs text-[#6D716B] mt-1">
                            Choose any available day on the calendar.
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-3 gap-2">
                          {APPOINTMENT_TIME_SLOTS.map((slot) => {
                            const isBlocked = blockedSlots.has(slot);
                            const isSelected = selectedSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={isBlocked}
                                onClick={() => {
                                  setSelectedSlot(slot);
                                  setSelectionError(null);
                                  setSubmitError(null);
                                }}
                                className={cn(
                                  "h-10 rounded-xl border text-xs font-semibold transition-all whitespace-nowrap",
                                  isBlocked &&
                                    "border-[#E7DFCF]/70 bg-[#F5EFE0]/60 text-[#6D716B]/55 line-through cursor-not-allowed",
                                  !isBlocked &&
                                    !isSelected &&
                                    "border-[#E7DFCF] bg-white text-[#172D2B] hover:border-[#B18B35] hover:bg-[#FBF8F0] cursor-pointer",
                                  isSelected &&
                                    "border-[#064442] bg-[#064442] text-white shadow-xs cursor-pointer"
                                )}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {selectionError && (
                        <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#D94B4B] font-medium">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {selectionError}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Customer Details Form */}
                  <div className="bg-white rounded-2xl border border-[#E7DFCF] p-4 sm:p-5 space-y-4">
                    <h3 className="text-sm sm:text-base font-bold text-[#064442]">
                      Customer Details
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label
                          htmlFor="appt-name"
                          className="block text-xs font-semibold text-[#172D2B] mb-1"
                        >
                          Customer Name *
                        </label>
                        <input
                          id="appt-name"
                          type="text"
                          {...register("customerName")}
                          placeholder="Enter full name"
                          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white"
                        />
                        {errors.customerName && (
                          <p className="mt-1 text-[11px] text-[#D94B4B]">
                            {errors.customerName.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="appt-phone"
                          className="block text-xs font-semibold text-[#172D2B] mb-1"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="appt-phone"
                          type="tel"
                          {...register("customerPhone")}
                          placeholder="+91 98765 43210"
                          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white"
                        />
                        {errors.customerPhone && (
                          <p className="mt-1 text-[11px] text-[#D94B4B]">
                            {errors.customerPhone.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="appt-email"
                          className="block text-xs font-semibold text-[#172D2B] mb-1"
                        >
                          Email Address *
                        </label>
                        <input
                          id="appt-email"
                          type="email"
                          {...register("customerEmail")}
                          placeholder="name@example.com"
                          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white"
                        />
                        {errors.customerEmail && (
                          <p className="mt-1 text-[11px] text-[#D94B4B]">
                            {errors.customerEmail.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Auto-populated summary fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                          Selected Outfit
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={product.name}
                          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#F5EFE0]/60 text-sm text-[#172D2B] font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                          Selected Date
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={formattedSelectedDate}
                          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#F5EFE0]/60 text-sm text-[#172D2B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                          Selected Time
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={selectedSlot || "Select a time slot"}
                          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#F5EFE0]/60 text-sm text-[#172D2B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="appt-notes"
                        className="block text-xs font-semibold text-[#172D2B] mb-1"
                      >
                        Additional Notes (optional)
                      </label>
                      <textarea
                        id="appt-notes"
                        rows={2}
                        {...register("notes")}
                        placeholder="Share preferred size, occasion date, or styling notes..."
                        className="w-full p-3 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white"
                      />
                      {errors.notes && (
                        <p className="mt-1 text-[11px] text-[#D94B4B]">
                          {errors.notes.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-[#FDECEC] border border-[#D94B4B]/30 text-xs text-[#D94B4B] flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-[#6D716B] inline-flex items-center gap-1.5">
                      <Info className="h-3.5 w-3.5 text-[#B18B35] shrink-0" />
                      <span>
                        UI preview mode — appointments are stored locally until
                        backend API is connected.
                      </span>
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto h-12 px-8 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] shadow-sm transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer shrink-0"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Confirming...</span>
                        </>
                      ) : (
                        <>
                          <CalendarDays className="h-4 w-4 text-[#D4B86A]" />
                          <span>Confirm Appointment</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
