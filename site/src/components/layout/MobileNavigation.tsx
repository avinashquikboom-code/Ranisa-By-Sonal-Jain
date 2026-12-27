"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronRight,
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
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            aria-label="Mobile Navigation"
            className="fixed right-0 top-0 bottom-0 z-50 w-[86%] max-w-sm bg-[#FBF8F0] shadow-2xl flex flex-col lg:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E7DFCF] bg-white">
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

            <nav className="flex-1 px-5 py-5 space-y-1">
              {[
                { label: "Home", href: "/" },
                { label: "Collections", href: "/collections" },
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
                  className="flex items-center justify-between py-3 px-3 rounded-xl text-[#172D2B] font-medium hover:bg-[#F3EAD3]/70 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    {item.icon && <Sparkles className="h-4 w-4 text-[#B18B35]" />}
                    {item.label}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#B18B35]" />
                </Link>
              ))}

              <div className="pt-4 pb-2">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B18B35] mb-2">
                  Shop By Collection
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.id}
                      href={`/collections/${col.slug}`}
                      onClick={onClose}
                      className="px-3 py-2 rounded-lg bg-white border border-[#E7DFCF] text-xs font-medium text-[#064442] hover:border-[#B18B35] transition-colors"
                    >
                      {col.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E7DFCF] grid grid-cols-4 gap-2">
                <Link
                  href="/search"
                  onClick={onClose}
                  className="flex flex-col items-center gap-1 py-2.5 rounded-xl bg-white border border-[#E7DFCF] text-[11px] text-[#064442]"
                >
                  <Search className="h-4 w-4" />
                  Search
                </Link>
                <Link
                  href="/wishlist"
                  onClick={onClose}
                  className="flex flex-col items-center gap-1 py-2.5 rounded-xl bg-white border border-[#E7DFCF] text-[11px] text-[#064442]"
                >
                  <Heart className="h-4 w-4" />
                  Wishlist ({wishlistCount})
                </Link>
                <Link
                  href="/cart"
                  onClick={onClose}
                  className="flex flex-col items-center gap-1 py-2.5 rounded-xl bg-white border border-[#E7DFCF] text-[11px] text-[#064442]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Bag ({cartCount})
                </Link>
                <Link
                  href="/account"
                  onClick={onClose}
                  className="flex flex-col items-center gap-1 py-2.5 rounded-xl bg-white border border-[#E7DFCF] text-[11px] text-[#064442]"
                >
                  <User className="h-4 w-4" />
                  Account
                </Link>
              </div>
            </nav>

            <div className="p-5 border-t border-[#E7DFCF] bg-white space-y-3">
              <Link
                href="/collections"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full h-11 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] transition-colors"
              >
                <Calendar className="h-4 w-4 text-[#D4B86A]" />
                Book Your Outfit
              </Link>
              <p className="text-center text-[11px] text-[#6D716B]">
                {BRAND.location} • {BRAND.phone}
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
