"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format, addDays } from "date-fns";
import {
  Heart,
  Calendar,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Ruler,
  X,
  ArrowRight,
  Star,
  Maximize2,
  AlertCircle,
} from "lucide-react";
import type { OutfitSize, Product, RentalDuration } from "@/types";
import {
  calculateRentalDates,
  cn,
  formatINR,
  getRentalPriceForDuration,
  isValidEventDate,
} from "@/lib/utils";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";
import { ProductCard } from "@/components/ui/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const router = useRouter();
  const mounted = useMounted();
  const wishlistIds = useRanisaStore((s) => s.wishlistIds);
  const toggleWishlist = useRanisaStore((s) => s.toggleWishlist);
  const addToCart = useRanisaStore((s) => s.addToCart);

  const wishlisted = mounted && wishlistIds.includes(product.id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const [selectedSize, setSelectedSize] = useState<OutfitSize>(
    product.availableSizes[0] ?? "M"
  );
  const [duration, setDuration] = useState<RentalDuration>(3);
  const [eventDate, setEventDate] = useState<string>("");
  const [minEventDate, setMinEventDate] = useState<string>("");
  const [checkedMsg, setCheckedMsg] = useState<string | null>(null);
  const [dateError, setDateError] = useState<string | null>(null);
  const [addedBanner, setAddedBanner] = useState(false);

  useEffect(() => {
    const today = new Date();
    setEventDate(format(addDays(today, 7), "yyyy-MM-dd"));
    setMinEventDate(format(addDays(today, 2), "yyyy-MM-dd"));
  }, []);

  const rentalPrice = getRentalPriceForDuration(
    product.pricePer3Days,
    duration
  );
  const validDate = isValidEventDate(eventDate);
  const dateInfo = validDate ? calculateRentalDates(eventDate, duration) : null;

  const handleCheckAvailability = () => {
    if (!validDate) {
      setDateError(
        "Please select an event date at least 2 days from today."
      );
      setCheckedMsg(null);
      return;
    }
    setDateError(null);
    setCheckedMsg(
      `Preview availability confirmed: Size ${selectedSize} is open for ${dateInfo?.pickupLabel} to ${dateInfo?.returnLabel}.`
    );
  };

  const buildCartItem = () => {
    if (!validDate || !dateInfo) {
      setDateError("Please choose a valid event date (at least 2 days ahead).");
      return null;
    }
    setDateError(null);
    return {
      id: `${product.id}-${selectedSize}-${dateInfo.eventDate}-${duration}`,
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      productImage: product.images[0],
      size: selectedSize,
      duration,
      eventDate: dateInfo.eventDate,
      pickupDate: dateInfo.pickupDate,
      returnDate: dateInfo.returnDate,
      rentalPrice,
      securityDeposit: product.securityDeposit,
    };
  };

  const handleAddToBag = () => {
    const item = buildCartItem();
    if (!item) return;
    addToCart(item);
    setAddedBanner(true);
    setTimeout(() => setAddedBanner(false), 3000);
  };

  const handleBookNow = () => {
    const item = buildCartItem();
    if (!item) return;
    addToCart(item);
    router.push("/checkout");
  };

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-8 sm:py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#6D716B] mb-6 flex flex-wrap items-center gap-1.5">
          <Link href="/" className="hover:text-[#064442]">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/collections/${product.collectionSlug}`}
            className="hover:text-[#064442]"
          >
            {product.collectionName}
          </Link>
          <span>/</span>
          <span className="text-[#064442] font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-[#E7DFCF] bg-[#F5EFE0] group">
              <Image
                src={product.images[activeImageIdx]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Full screen preview"
                className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#064442] shadow-md hover:bg-white cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={cn(
                  "absolute top-4 right-4 h-11 w-11 rounded-full flex items-center justify-center shadow-md cursor-pointer transition-colors",
                  wishlisted
                    ? "bg-[#064442] text-[#D4B86A]"
                    : "bg-white/90 text-[#064442]"
                )}
              >
                <Heart className={cn("h-5 w-5", wishlisted && "fill-[#D4B86A]")} />
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImageIdx(i)}
                    className={cn(
                      "relative w-20 aspect-[3/4] rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer",
                      activeImageIdx === i
                        ? "border-[#B18B35]"
                        : "border-[#E7DFCF] opacity-75 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Rental Booking Details */}
          <div id="booking" className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-[#E7DFCF] p-6 sm:p-8 shadow-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B18B35]">
                  {product.collectionName}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#064442] bg-[#F3EAD3] px-2.5 py-1 rounded-full">
                  <Star className="h-3.5 w-3.5 fill-[#B18B35] text-[#B18B35]" />
                  {product.rating} ({product.rentalCount} rentals)
                </span>
              </div>

              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#064442]">
                {product.name}
              </h1>

              <p className="mt-3 text-sm sm:text-[15px] text-[#6D716B] leading-relaxed">
                {product.description}
              </p>

              {/* Pricing */}
              <div className="mt-5 p-4 rounded-2xl bg-[#FBF8F0] border border-[#E7DFCF] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-2xl sm:text-3xl font-bold text-[#064442]">
                    {formatINR(rentalPrice)}
                  </span>
                  <span className="text-sm text-[#6D716B] ml-1.5">
                    / {duration} Days
                  </span>
                  <p className="text-xs text-[#6D716B] mt-0.5">
                    Retail value ~{formatINR(product.originalValue)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-[#064442]">
                    Refundable Deposit
                  </p>
                  <p className="text-sm font-bold text-[#B18B35]">
                    {formatINR(product.securityDeposit)}
                  </p>
                </div>
              </div>

              {/* Size selector */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-sm font-semibold text-[#172D2B]">
                    Select Size
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#B18B35] hover:underline cursor-pointer"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Size Guide
                  </button>
                </div>
                <div className="flex gap-2.5">
                  {product.sizes.map((size) => {
                    const avail = product.availableSizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!avail}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "h-11 min-w-[56px] rounded-xl border text-sm font-semibold transition-all cursor-pointer",
                          !avail &&
                            "opacity-40 line-through cursor-not-allowed",
                          selectedSize === size
                            ? "bg-[#064442] text-white border-[#064442] shadow-sm"
                            : "bg-white text-[#172D2B] border-[#E7DFCF] hover:border-[#B18B35]"
                        )}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Duration selector */}
              <div className="mt-6">
                <span className="block text-sm font-semibold text-[#172D2B] mb-2.5">
                  Rental Duration
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {([3, 5, 7] as RentalDuration[]).map((d) => {
                    const price = getRentalPriceForDuration(
                      product.pricePer3Days,
                      d
                    );
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDuration(d)}
                        className={cn(
                          "py-3 px-2 rounded-xl border text-center transition-all cursor-pointer",
                          duration === d
                            ? "bg-[#064442] text-white border-[#064442]"
                            : "bg-[#FBF8F0] text-[#172D2B] border-[#E7DFCF] hover:border-[#B18B35]"
                        )}
                      >
                        <p className="text-sm font-semibold">{d} Days</p>
                        <p
                          className={cn(
                            "text-xs mt-0.5",
                            duration === d ? "text-[#D4B86A]" : "text-[#6D716B]"
                          )}
                        >
                          {formatINR(price)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Event date & calculated pickup/return */}
              <div className="mt-6">
                <label
                  htmlFor="event-date"
                  className="block text-sm font-semibold text-[#172D2B] mb-2"
                >
                  Select Event Date
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B18B35] pointer-events-none" />
                    <input
                      id="event-date"
                      type="date"
                      min={minEventDate}
                      value={eventDate}
                      onChange={(e) => {
                        setEventDate(e.target.value);
                        setCheckedMsg(null);
                      }}
                      className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm text-[#172D2B] focus:outline-none focus:border-[#B18B35]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckAvailability}
                    className="h-11 px-5 rounded-xl border border-[#064442] text-[#064442] text-xs sm:text-sm font-medium hover:bg-[#064442] hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    Check Availability
                  </button>
                </div>

                {dateError && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {dateError}
                  </p>
                )}

                {checkedMsg && (
                  <p className="mt-2 flex items-start gap-1.5 text-xs text-[#064442] bg-[#F3EAD3]/70 p-2.5 rounded-lg">
                    <CheckCircle2 className="h-4 w-4 text-[#064442] shrink-0 mt-0.5" />
                    {checkedMsg}
                  </p>
                )}

                {dateInfo && (
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center bg-[#FBF8F0] border border-[#E7DFCF] rounded-xl p-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#6D716B]">
                        Pickup
                      </p>
                      <p className="text-xs font-semibold text-[#064442] mt-0.5">
                        {dateInfo.pickupLabel}
                      </p>
                    </div>
                    <div className="border-x border-[#E7DFCF]">
                      <p className="text-[10px] uppercase tracking-wider text-[#B18B35]">
                        Event Day
                      </p>
                      <p className="text-xs font-semibold text-[#064442] mt-0.5">
                        {dateInfo.eventLabel}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#6D716B]">
                        Return
                      </p>
                      <p className="text-xs font-semibold text-[#064442] mt-0.5">
                        {dateInfo.returnLabel}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* CTAs */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleBookNow}
                  className="flex-1 h-12 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] shadow-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="flex-1 h-12 rounded-full border border-[#064442] text-[#064442] text-sm font-medium hover:bg-[#F3EAD3]/70 transition-colors cursor-pointer"
                >
                  Add to Rental Bag
                </button>
              </div>

              {addedBanner && (
                <div className="mt-3 p-3 rounded-xl bg-[#064442] text-white text-xs flex items-center justify-between">
                  <span>Added to your rental bag!</span>
                  <Link href="/cart" className="text-[#D4B86A] underline font-medium">
                    View Bag
                  </Link>
                </div>
              )}

              {/* Includes & Garment details */}
              <div className="mt-7 pt-6 border-t border-[#E7DFCF] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <h3 className="font-semibold text-[#064442] mb-1.5">
                    Fabric & Craftsmanship
                  </h3>
                  <p className="text-[#6D716B]">{product.fabric}</p>
                  <p className="text-[#6D716B] mt-1">{product.workDetails}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#064442] mb-1.5">
                    Includes
                  </h3>
                  <ul className="space-y-1 text-[#6D716B]">
                    {product.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3 text-[#B18B35] shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-[#6D716B] bg-[#FBF8F0] p-3 rounded-xl border border-[#E7DFCF]">
                <ShieldCheck className="h-4 w-4 text-[#B18B35] shrink-0" />
                <span>
                  Professionally sanitized, steam-pressed &amp; dry-cleaning is
                  included in your rental price.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Outfits */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E7DFCF]">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442] text-center mb-8">
              You May Also Love
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 h-10 w-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative w-full max-w-xl aspect-[3/4] max-h-[88vh]">
            <Image
              src={product.images[activeImageIdx]}
              alt={product.name}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#064442]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="bg-white rounded-3xl border border-[#E7DFCF] max-w-md w-full p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl font-semibold text-[#064442]">
                Boutique Size Guide (Inches)
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-[#F5EFE0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E7DFCF] text-[#B18B35]">
                  <th className="py-2 text-left">Size</th>
                  <th className="py-2 text-center">Bust</th>
                  <th className="py-2 text-center">Waist</th>
                  <th className="py-2 text-center">Hip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7DFCF]/70 text-[#172D2B]">
                {[
                  ["S", "34", "28", "37"],
                  ["M", "36", "30", "39"],
                  ["L", "38", "32", "41"],
                  ["XL", "40", "34", "43"],
                ].map(([sz, b, w, h]) => (
                  <tr key={sz}>
                    <td className="py-2.5 font-semibold">{sz}</td>
                    <td className="py-2.5 text-center">{b}&quot;</td>
                    <td className="py-2.5 text-center">{w}&quot;</td>
                    <td className="py-2.5 text-center">{h}&quot;</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-[#6D716B]">
              Complimentary minor temporary alterations are available at our
              Vadodara boutique prior to pickup.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
