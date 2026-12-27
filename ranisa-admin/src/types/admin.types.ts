export type BookingStatus =
  | "Confirmed"
  | "Picked Up"
  | "In Use"
  | "Completed"
  | "Returned"
  | "Cancelled";

export type OutfitStatus =
  | "Available"
  | "Rented"
  | "Maintenance"
  | "Not Available";

export interface BookingRecord {
  id: string;
  customer: string;
  phone: string;
  email: string;
  outfit: string;
  sku: string;
  size: "S" | "M" | "L" | "XL";
  pickupDate: string;
  returnDate: string;
  datesLabel: string;
  rentalAmount: number;
  depositAmount: number;
  amount: number;
  status: BookingStatus;
  paymentStatus: "Verified (Demo)" | "Pending" | "Refunded";
  eventType: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  totalBookings: number;
  totalSpent: number;
  lastEvent: string;
  notes?: string;
}

export interface OutfitRecord {
  id: string;
  sku: string;
  name: string;
  category: string;
  color: string;
  sizes: Array<"S" | "M" | "L" | "XL">;
  price3Days: number;
  originalValue: number;
  securityDeposit: number;
  stockQty: number;
  rentalsCount: number;
  status: OutfitStatus;
  image: string;
  featured: boolean;
}

export interface CouponRecord {
  id: string;
  code: string;
  type: "Percentage" | "Fixed";
  value: number;
  minBooking: number;
  usage: number;
  limit: number;
  validUntil: string;
  active: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
}
