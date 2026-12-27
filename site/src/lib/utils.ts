import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { addDays, format, isAfter, isBefore, parseISO, startOfDay } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateRentalDates(eventDateStr: string, durationDays: 3 | 5 | 7) {
  const eventDate = parseISO(eventDateStr);
  const pickupDate = addDays(eventDate, -1);
  const returnDate = addDays(pickupDate, durationDays);
  return {
    eventDate: format(eventDate, "yyyy-MM-dd"),
    pickupDate: format(pickupDate, "yyyy-MM-dd"),
    returnDate: format(returnDate, "yyyy-MM-dd"),
    pickupLabel: format(pickupDate, "dd MMM yyyy"),
    eventLabel: format(eventDate, "dd MMM yyyy"),
    returnLabel: format(returnDate, "dd MMM yyyy"),
  };
}

export function isValidEventDate(eventDateStr: string): boolean {
  if (!eventDateStr) return false;
  try {
    const parsed = parseISO(eventDateStr);
    const minAllowed = addDays(startOfDay(new Date()), 2);
    return !isBefore(startOfDay(parsed), minAllowed);
  } catch {
    return false;
  }
}

export function isValidRentalRange(pickupStr: string, returnStr: string): boolean {
  if (!pickupStr || !returnStr) return false;
  try {
    const pickup = parseISO(pickupStr);
    const ret = parseISO(returnStr);
    return isAfter(ret, pickup);
  } catch {
    return false;
  }
}

export function getRentalPriceForDuration(
  basePrice3Days: number,
  duration: 3 | 5 | 7
): number {
  if (duration === 3) return basePrice3Days;
  if (duration === 5) return Math.round((basePrice3Days * 1.28) / 50) * 50;
  return Math.round((basePrice3Days * 1.52) / 50) * 50;
}
