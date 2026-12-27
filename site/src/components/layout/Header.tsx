"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  User,
  Heart,
  Calendar,
  ChevronDown,
  Menu,
  ShoppingBag,
} from "lucide-react";
import { RanisaLogo } from "@/components/ui/RanisaLogo";
import { COLLECTIONS } from "@/data/collections";
import { cn } from "@/lib/utils";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const pathname = usePathname();
  const mounted = useMounted();
  const wishlistCount = useRanisaStore((s) => s.wishlistIds.length);
  const cartCount = useRanisaStore((s) => s.cart.length);

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkClass = (active: boolean) =>
    cn(
      "relative text-[14px] font-medium transition-colors duration-200 py-1",
      active ? "text-[#064442]" : "text-[#172D2B] hover:text-[#064442]",
      "after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#B18B35] after:origin-left after:transition-transform after:duration-300",
      active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
    );

  return (
    <>
      <motion.header
        initial={{ y: -12, opacity: 0.9 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300 border-b",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-[#E7DFCF] shadow-[0_6px_24px_rgba(6,68,66,0.06)]"
            : "bg-[#FBF8F0] border-[#E7DFCF]/80"
        )}
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 h-[72px] sm:h-[82px] flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <div className="shrink-0">
            <RanisaLogo size="md" />
          </div>

          {/* Center: Desktop Nav */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            <Link href="/" className={navLinkClass(pathname === "/")}>
              Home
            </Link>

            {/* Collections Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                href="/collections"
                onClick={() => setDropdownOpen(false)}
                className={cn(
                  navLinkClass(pathname.startsWith("/collections")),
                  "inline-flex items-center gap-1"
                )}
              >
                Collections
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200 text-[#B18B35]",
                    dropdownOpen && "rotate-180"
                  )}
                />
              </Link>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px]"
                  >
                    <div className="bg-white rounded-2xl border border-[#E7DFCF] shadow-[0_18px_40px_rgba(6,68,66,0.12)] p-3">
                      <div className="grid grid-cols-1 gap-1">
                        {COLLECTIONS.map((col) => (
                          <Link
                            key={col.id}
                            href={`/collections/${col.slug}`}
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#FBF8F0] transition-colors group"
                          >
                            <div>
                              <p className="text-sm font-medium text-[#172D2B] group-hover:text-[#064442]">
                                {col.name}
                              </p>
                              <p className="text-[11px] text-[#6D716B] line-clamp-1">
                                {col.tagline}
                              </p>
                            </div>
                            <span className="text-[11px] font-medium text-[#B18B35]">
                              {col.itemCount}+
                            </span>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-2 pt-2 border-t border-[#E7DFCF] px-3 pb-1">
                        <Link
                          href="/virtual-try-on"
                          onClick={() => setDropdownOpen(false)}
                          className="text-xs font-medium text-[#064442] hover:text-[#B18B35] transition-colors"
                        >
                          Explore Virtual Try-On Studio →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/rental-plans"
              className={navLinkClass(pathname === "/rental-plans")}
            >
              Rental Plans
            </Link>
            <Link
              href="/how-it-works"
              className={navLinkClass(pathname === "/how-it-works")}
            >
              How It Works
            </Link>
            <Link
              href="/about"
              className={navLinkClass(pathname === "/about")}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className={navLinkClass(pathname === "/contact")}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Icons + CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <Link
              href="/search"
              aria-label="Search outfits"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center text-[#172D2B] hover:bg-[#F3EAD3]/70 hover:text-[#064442] transition-colors"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </Link>

            <Link
              href="/account"
              aria-label="Customer account"
              className="hidden sm:flex h-9 w-9 sm:h-10 sm:w-10 rounded-full items-center justify-center text-[#172D2B] hover:bg-[#F3EAD3]/70 hover:text-[#064442] transition-colors"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center text-[#172D2B] hover:bg-[#F3EAD3]/70 hover:text-[#064442] transition-colors"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} />
              {mounted && wishlistCount > 0 && (
                <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-[#B18B35] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {mounted && cartCount > 0 && (
              <Link
                href="/cart"
                aria-label="Rental bag"
                className="relative hidden sm:flex h-9 w-9 sm:h-10 sm:w-10 rounded-full items-center justify-center text-[#172D2B] hover:bg-[#F3EAD3]/70 hover:text-[#064442] transition-colors"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
                <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-[#064442] text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              </Link>
            )}

            <Link
              href="/collections"
              className="hidden sm:inline-flex items-center gap-2 h-10 sm:h-11 px-4 sm:px-5 ml-1 rounded-full bg-[#064442] text-white text-xs sm:text-sm font-medium hover:bg-[#0C5753] shadow-sm transition-all duration-200 whitespace-nowrap"
            >
              <Calendar className="h-4 w-4 text-[#D4B86A]" />
              <span>Book Your Outfit</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden h-10 w-10 rounded-full flex items-center justify-center text-[#064442] hover:bg-[#F3EAD3]/70 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileNavigation
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        wishlistCount={mounted ? wishlistCount : 0}
        cartCount={mounted ? cartCount : 0}
      />
    </>
  );
}
