import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import type {
  AppointmentRecord,
  AppointmentRequest,
  AppointmentResponse,
  Collection,
  Product,
  TryOnRequest,
  TryOnResponse,
} from "@/types";

/**
 * API-ready service layer.
 * Uses local curated mock data during the initial frontend phase.
 * Replace the method implementations with real HTTP calls when the backend API is connected.
 */

export async function fetchCollections(): Promise<Collection[]> {
  return Promise.resolve(COLLECTIONS);
}

export async function fetchCollectionBySlug(
  slug: string
): Promise<Collection | undefined> {
  return Promise.resolve(COLLECTIONS.find((c) => c.slug === slug));
}

export async function fetchProducts(params?: {
  collectionSlug?: string;
  trendingOnly?: boolean;
  query?: string;
}): Promise<Product[]> {
  let list = [...PRODUCTS];
  if (params?.collectionSlug) {
    list = list.filter((p) => p.collectionSlug === params.collectionSlug);
  }
  if (params?.trendingOnly) {
    list = list.filter((p) => p.isTrending);
  }
  if (params?.query) {
    const q = params.query.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collectionName.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.occasion.some((o) => o.toLowerCase().includes(q)) ||
        p.fabric.toLowerCase().includes(q)
    );
  }
  return Promise.resolve(list);
}

export async function fetchProductBySlug(
  slug: string
): Promise<Product | undefined> {
  return Promise.resolve(PRODUCTS.find((p) => p.slug === slug));
}

/**
 * Virtual Try-On Provider Interface
 * No external AI try-on provider is connected yet, so this service transparently
 * reports preview mode rather than fabricating a fake overlaid image.
 */
export interface VirtualTryOnProvider {
  isConfigured(): boolean;
  generatePreview(request: TryOnRequest): Promise<TryOnResponse>;
}

class PreviewVirtualTryOnService implements VirtualTryOnProvider {
  isConfigured(): boolean {
    return Boolean(process.env.NEXT_PUBLIC_TRYON_API_URL);
  }

  async generatePreview(request: TryOnRequest): Promise<TryOnResponse> {
    await new Promise((resolve) => setTimeout(resolve, 900));

    if (!request.userImageDataUrl || !request.outfitId) {
      return {
        status: "error",
        providerConnected: false,
        message: "Please provide a photograph and select an outfit first.",
      };
    }

    return {
      status: "preview_mode",
      providerConnected: false,
      message:
        "AI Virtual Try-On is currently in preview mode. Connect a licensed virtual try-on provider API (via NEXT_PUBLIC_TRYON_API_URL) to generate live garment-draping results. Your photo stays locally in your browser and is not uploaded.",
    };
  }
}

export const virtualTryOnService: VirtualTryOnProvider =
  new PreviewVirtualTryOnService();

/**
 * Boutique Appointment Booking Service (API-ready)
 * Store hours: Monday to Sunday, 11:00 AM – 8:30 PM.
 * Bookable appointment trial slots run every 30 minutes from 11:00 AM to 06:30 PM.
 */
export const APPOINTMENT_TIME_SLOTS = [
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
] as const;

export function isDateUnavailableForAppointment(isoDate: string): boolean {
  // Deterministic preview maintenance/closed dates (e.g. 2nd & 18th of upcoming months)
  const day = Number(isoDate.split("-")[2]);
  return day === 12 || day === 26;
}

export function getUnavailableSlotsForDate(
  isoDate: string,
  existingAppointments: AppointmentRecord[],
  productId?: string
): Set<string> {
  const blocked = new Set<string>();
  const day = Number(isoDate.split("-")[2]) || 1;

  // Deterministic preview slots that appear already reserved
  if (day % 2 === 0) {
    blocked.add("12:00 PM");
    blocked.add("04:00 PM");
  } else {
    blocked.add("01:30 PM");
    blocked.add("05:30 PM");
  }

  // Also block any slot already saved by the customer in the current preview store
  for (const appt of existingAppointments) {
    if (
      appt.appointmentDate === isoDate &&
      (!productId || appt.productId === productId)
    ) {
      blocked.add(appt.timeSlot);
    }
  }

  return blocked;
}

export async function submitAppointmentRequest(
  request: AppointmentRequest,
  existingAppointments: AppointmentRecord[]
): Promise<AppointmentResponse> {
  await new Promise((resolve) => setTimeout(resolve, 650));

  if (
    !request.appointmentDate ||
    !request.timeSlot ||
    !request.customerName.trim() ||
    !request.customerPhone.trim() ||
    !request.customerEmail.trim()
  ) {
    return {
      success: false,
      mode: "preview",
      error: "Please fill in all required details and choose a date and time slot.",
    };
  }

  if (isDateUnavailableForAppointment(request.appointmentDate)) {
    return {
      success: false,
      mode: "preview",
      error: "Selected date is unavailable for boutique appointments. Please choose another date.",
    };
  }

  const duplicate = existingAppointments.some(
    (appt) =>
      appt.appointmentDate === request.appointmentDate &&
      appt.timeSlot === request.timeSlot &&
      appt.productId === request.productId
  );

  if (duplicate) {
    return {
      success: false,
      mode: "preview",
      error: "An appointment is already booked for this outfit, date, and time slot.",
    };
  }

  const blocked = getUnavailableSlotsForDate(
    request.appointmentDate,
    existingAppointments,
    request.productId
  );

  if (blocked.has(request.timeSlot)) {
    return {
      success: false,
      mode: "preview",
      error: "This time slot is no longer available. Please select another time.",
    };
  }

  const datePart = request.appointmentDate.replace(/-/g, "");
  const suffix = String(Math.floor(1000 + Math.random() * 9000));

  const record: AppointmentRecord = {
    id: `appt-${Date.now()}`,
    referenceNumber: `RAP-${datePart}-${suffix}`,
    productId: request.productId,
    productName: request.productName,
    productImage: request.productImage,
    productSlug: request.productSlug,
    appointmentDate: request.appointmentDate,
    timeSlot: request.timeSlot,
    customerName: request.customerName.trim(),
    customerPhone: request.customerPhone.trim(),
    customerEmail: request.customerEmail.trim(),
    notes: request.notes?.trim() || undefined,
    createdAt: new Date().toISOString(),
    mode: "preview",
  };

  return {
    success: true,
    mode: "preview",
    appointment: record,
  };
}
