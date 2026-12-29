"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  BookingRecord,
  BookingStatus,
  CouponRecord,
  CustomerRecord,
  NotificationItem,
  OutfitRecord,
} from "@/types/admin.types";
import {
  INITIAL_BOOKINGS,
  INITIAL_COUPONS,
  INITIAL_CUSTOMERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_OUTFITS,
} from "@/data/mockData";

interface AdminStore {
  bookings: BookingRecord[];
  addBooking: (b: BookingRecord) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;

  customers: CustomerRecord[];
  addCustomer: (c: CustomerRecord) => void;
  updateCustomer: (id: string, patch: Partial<CustomerRecord>) => void;

  outfits: OutfitRecord[];
  addOutfit: (o: OutfitRecord) => void;
  toggleOutfitFeatured: (id: string) => void;

  coupons: CouponRecord[];
  addCoupon: (c: CouponRecord) => void;
  toggleCoupon: (id: string) => void;

  notifications: NotificationItem[];
  markAllRead: () => void;
}

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      bookings: INITIAL_BOOKINGS,
      addBooking: (b) =>
        set((s) => ({ bookings: [b, ...s.bookings] })),
      updateBookingStatus: (id, status) =>
        set((s) => ({
          bookings: s.bookings.map((b) =>
            b.id === id ? { ...b, status } : b
          ),
        })),

      customers: INITIAL_CUSTOMERS,
      addCustomer: (c) =>
        set((s) => ({ customers: [c, ...s.customers] })),
      updateCustomer: (id, patch) =>
        set((s) => ({
          customers: s.customers.map((c) =>
            c.id === id ? { ...c, ...patch } : c
          ),
        })),

      outfits: INITIAL_OUTFITS,
      addOutfit: (o) =>
        set((s) => ({ outfits: [o, ...s.outfits] })),
      toggleOutfitFeatured: (id) =>
        set((s) => ({
          outfits: s.outfits.map((o) =>
            o.id === id ? { ...o, featured: !o.featured } : o
          ),
        })),

      coupons: INITIAL_COUPONS,
      addCoupon: (c) =>
        set((s) => ({ coupons: [c, ...s.coupons] })),
      toggleCoupon: (id) =>
        set((s) => ({
          coupons: s.coupons.map((c) =>
            c.id === id ? { ...c, active: !c.active } : c
          ),
        })),

      notifications: INITIAL_NOTIFICATIONS,
      markAllRead: () =>
        set((s) => ({
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        })),
    }),
    { name: "ranisa-admin-store-v1" }
  )
);
