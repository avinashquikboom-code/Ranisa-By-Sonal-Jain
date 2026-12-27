"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronRight,
  ChevronDown,
  Calendar,
  Search,
  Heart,
  ShoppingBag,
  User,
  Sparkles,
} from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { BRAND } from "@/data/site";
import { RanisaLogo } from "@/components/ui/RanisaLogo";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  wishlistCount: number;
  cartCount: number;
}

export function MobileNavigation({
  open,
  onClose,
  wishlistCount,
  cartCount,
}: MobileNavigationProps) {
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#064442]/45 backdrop-blur-xs lg:hidden"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed right-0 top-0 bottom-0 z-50 h-dvh w-[88%] max-w-[390px] bg-[#FBF8F0] shadow-2xl flex flex-col lg:hidden overflow-hidden"
          >
            {/* Top Drawer Header */}
            <div className="shrink-0 flex items-center justify-between px-5 py-3.5 border-b border-[#E7DFCF] bg-white">
              <RanisaLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="h-9 w-9 rounded-full flex items-center justify-center text-[#064442] hover:bg-[#F5EFE0] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Middle: Section A (Nav) + Section B (Shop By Collection) */}
            <nav className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-5">
              {/* Section A — Navigation Links */}
              <div className="space-y-0.5">
                <Link
                  href="/"
                  onClick={onClose}
                  className="flex items-center justify-between py-3 px-3 rounded-xl text-[15px] font-bold text-[#172D2B] hover:bg-[#F3EAD3]/70 transition-colors"
                >
                  <span>Home</span>
                  <ChevronRight className="h-4 w-4 text-[#B18B35] shrink-0" />
                </Link>

                {/* Expandable Collections item */}
                <div>
                  <div className="flex items-center rounded-xl hover:bg-[#F3EAD3]/70 transition-colors">
                    <Link
                      href="/collections"
                      onClick={onClose}
                      className="flex-1 py-3 pl-3 text-[15px] font-bold text-[#172D2B]"
                    >
                      Collections
                    </Link>
                    <button
                      type="button"
                      onClick={() => setCollectionsOpen((v) => !v)}
                      aria-expanded={collectionsOpen}
                      aria-label="Toggle collections submenu"
                      className="p-3 text-[#B18B35] cursor-pointer"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          collectionsOpen && "rotate-180"
                        )}
                      />
                    </button>
                  </div>

                  {collectionsOpen && (
                    <div className="ml-4 pl-3 border-l border-[#B18B35]/35 space-y-0.5 mb-1">
                      {COLLECTIONS.map((col) => (
                        <Link
                          key={col.id}
                          href={`/collections/${col.slug}`}
                          onClick={onClose}
                          className="block py-2 px-2 rounded-lg text-xs font-semibold text-[#064442] hover:bg-[#F3EAD3]/60"
                        >
                          {col.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {[
                  { label: "Rental Plans", href: "/rental-plans" },
                  { label: "How It Works", href: "/how-it-works" },
                  { label: "Virtual Try-On", href: "/virtual-try-on", icon: true },
                  { label: "About Us", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-3 px-3 rounded-xl text-[15px] font-bold text-[#172D2B] hover:bg-[#F3EAD3]/70 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      {item.icon && (
                        <Sparkles className="h-4 w-4 text-[#B18B35] shrink-0" />
                      )}
                      {item.label}
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#B18B35] shrink-0" />
                  </Link>
                ))}
              </div>

              {/* Section B — Shop By Collection (2-column equal grid) */}
              <div className="pt-3 border-t border-[#E7DFCF]">
                <p className="px-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#B18B35] mb-2.5">
                  Shop By Collection
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.id}
                      href={`/collections/${col.slug}`}
                      onClick={onClose}
                      className="min-h-[42px] px-2.5 py-2 rounded-xl bg-white border border-[#E7DFCF] text-xs font-bold text-[#064442] flex items-center justify-center text-center leading-tight hover:border-[#B18B35] transition-colors"
                    >
                      {col.name}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            {/* Fixed Bottom Section: Quick Actions + Book Your Outfit + Store Info */}
            <div className="shrink-0 px-4 pt-3.5 pb-[calc(1rem+env(safe-area-inset-bottom))] border-t border-[#E7DFCF] bg-white space-y-3 shadow-[0_-6px_20px_rgba(6,68,66,0.05)]">
              {/* Section C — 4 Equal Quick Action Cards */}
              <div className="grid grid-cols-4 gap-2">
                <Link
                  href="/search"
                  onClick={onClose}
                  className="h-[60px] rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#064442] hover:border-[#B18B35] transition-colors"
                >
                  <Search className="h-4 w-4 text-[#064442]" />
                  <span>Search</span>
                </Link>

                <Link
                  href="/wishlist"
                  onClick={onClose}
                  className="relative h-[60px] rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#064442] hover:border-[#B18B35] transition-colors"
                >
                  <Heart className="h-4 w-4 text-[#064442]" />
                  <span>Wishlist</span>
                  {wishlistCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 h-4 min-w-4 px-1 rounded-full bg-[#B18B35] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                <Link
                  href="/cart"
                  onClick={onClose}
                  className="relative h-[60px] rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#064442] hover:border-[#B18B35] transition-colors"
                >
                  <ShoppingBag className="h-4 w-4 text-[#064442]" />
                  <span>Bag</span>
                  {cartCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 h-4 min-w-4 px-1 rounded-full bg-[#064442] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                      {cartCount}
                    </span>
                  )}
                </Link>

                <Link
                  href="/account"
                  onClick={onClose}
                  className="h-[60px] rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#064442] hover:border-[#B18B35] transition-colors"
                >
                  <User className="h-4 w-4 text-[#064442]" />
                  <span>Account</span>
                </Link>
              </div>

              {/* Book Your Outfit CTA */}
              <Link
                href="/collections"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full h-12 rounded-full bg-[#064442] text-white text-sm font-bold hover:bg-[#0C5753] transition-colors"
              >
                <Calendar className="h-4 w-4 text-[#D4B86A]" />
                <span>Book Your Outfit</span>
              </Link>

              {/* Store Information */}
              <p className="text-center text-[11px] font-medium text-[#6D716B]">
                {BRAND.location} &bull; {BRAND.phone}
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
