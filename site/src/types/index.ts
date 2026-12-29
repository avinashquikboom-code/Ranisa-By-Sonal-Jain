export type OutfitSize = "S" | "M" | "L" | "XL";
export type RentalDuration = 3 | 5 | 7;

export interface Collection {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  bannerImage: string;
  itemCount: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collectionSlug: string;
  collectionName: string;
  pricePer3Days: number;
  securityDeposit: number;
  originalValue: number;
  sizes: OutfitSize[];
  availableSizes: OutfitSize[];
  color: string;
  fabric: string;
  workDetails: string;
  occasion: string[];
  description: string;
  careInstructions: string;
  includes: string[];
  images: string[];
  isTrending?: boolean;
  isAvailable: boolean;
  rating: number;
  rentalCount: number;
  unavailableRanges?: Array<{ start: string; end: string }>;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  promoLabel?: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  size: OutfitSize;
  duration: RentalDuration;
  eventDate: string;
  pickupDate: string;
  returnDate: string;
  rentalPrice: number;
  securityDeposit: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}

export interface BookingRecord {
  id: string;
  bookingRef: string;
  createdAt: string;
  status: "Confirmed (Demo)" | "Pickup Scheduled" | "Returned" | "Cancelled";
  deliveryMethod: "boutique-pickup" | "home-delivery";
  paymentMethod: "upi" | "card" | "boutique";
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  items: CartItem[];
  totalRental: number;
  totalDeposit: number;
  grandTotal: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  isAuthenticated: boolean;
}

export interface RentalPlan {
  id: string;
  days: RentalDuration;
  title: string;
  subtitle: string;
  multiplierLabel: string;
  depositRange: string;
  popular?: boolean;
  features: string[];
}

export interface FAQItem {
  id: string;
  category: "Booking & Dates" | "Pricing & Deposit" | "Sizing & Fitting" | "Care & Return";
  question: string;
  answer: string;
}

export interface TryOnRequest {
  userImageDataUrl: string;
  outfitId: string;
  size: OutfitSize;
}

export interface TryOnResponse {
  status: "preview_mode" | "completed" | "error";
  providerConnected: boolean;
  message: string;
  resultImageUrl?: string;
}

export interface AppointmentRecord {
  id: string;
  referenceNumber: string;
  productId: string;
  productName: string;
  productImage: string;
  productSlug: string;
  appointmentDate: string; // yyyy-MM-dd
  timeSlot: string; // e.g. "11:00 AM"
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes?: string;
  createdAt: string;
  mode: "preview" | "live";
}

export interface AppointmentRequest {
  productId: string;
  productName: string;
  productImage: string;
  productSlug: string;
  appointmentDate: string;
  timeSlot: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes?: string;
}

export interface AppointmentResponse {
  success: boolean;
  mode: "preview" | "live";
  appointment?: AppointmentRecord;
  error?: string;
}
