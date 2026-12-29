"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AppointmentRecord,
  BookingRecord,
  CartItem,
  SavedAddress,
  UserProfile,
} from "@/types";

interface RanisaStore {
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;

  bookings: BookingRecord[];
  addBooking: (booking: BookingRecord) => void;

  appointments: AppointmentRecord[];
  addAppointment: (appointment: AppointmentRecord) => void;

  addresses: SavedAddress[];
  addAddress: (address: SavedAddress) => void;
  removeAddress: (id: string) => void;

  user: UserProfile | null;
  signInDemo: (profile: Omit<UserProfile, "isAuthenticated">) => void;
  signOut: () => void;
}

export const useRanisaStore = create<RanisaStore>()(
  persist(
    (set, get) => ({
      wishlistIds: [],
      toggleWishlist: (productId) =>
        set((state) => {
          const exists = state.wishlistIds.includes(productId);
          return {
            wishlistIds: exists
              ? state.wishlistIds.filter((id) => id !== productId)
              : [...state.wishlistIds, productId],
          };
        }),
      isWishlisted: (productId) => get().wishlistIds.includes(productId),

      cart: [],
      addToCart: (item) =>
        set((state) => {
          const filtered = state.cart.filter(
            (c) =>
              !(
                c.productId === item.productId &&
                c.size === item.size &&
                c.eventDate === item.eventDate
              )
          );
          return { cart: [...filtered, item] };
        }),
      removeFromCart: (id) =>
        set((state) => ({ cart: state.cart.filter((c) => c.id !== id) })),
      clearCart: () => set({ cart: [] }),

      bookings: [],
      addBooking: (booking) =>
        set((state) => ({ bookings: [booking, ...state.bookings] })),

      appointments: [],
      addAppointment: (appointment) =>
        set((state) => ({
          appointments: [appointment, ...state.appointments],
        })),

      addresses: [
        {
          id: "addr-1",
          label: "Home (Demo)",
          fullName: "Guest Customer",
          phone: "+91 98765 43210",
          addressLine: "Alkapuri Road, Near Heritage Circle",
          city: "Vadodara",
          state: "Gujarat",
          pincode: "390007",
        },
      ],
      addAddress: (address) =>
        set((state) => ({ addresses: [address, ...state.addresses] })),
      removeAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        })),

      user: null,
      signInDemo: (profile) =>
        set({
          user: { ...profile, isAuthenticated: true },
        }),
      signOut: () => set({ user: null }),
    }),
    {
      name: "ranisa-store-v1",
    }
  )
);
