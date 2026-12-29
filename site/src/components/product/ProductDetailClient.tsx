"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { addDays, format, parseISO, isBefore, startOfDay } from "date-fns";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Heart,
  Maximize2,
  Camera,
  Calendar,
  CalendarCheck,
  CalendarDays,
  ShieldCheck,
  Gift,
  Truck,
  UserCheck,
  Star,
  Check,
  Ruler,
  X,
  Play,
  ArrowRight,
  Upload,
  RefreshCw,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Crown,
} from "lucide-react";
import type { OutfitSize, Product, RentalDuration, TryOnResponse } from "@/types";
import { cn, formatINR } from "@/lib/utils";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";
import { FAQS } from "@/data/site";
import { PRODUCTS } from "@/data/products";
import { virtualTryOnService } from "@/services/api";
import { BookAppointmentModal } from "@/components/product/BookAppointmentModal";

import "swiper/css";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

type InfoTab = "details" | "policy" | "care" | "faqs";

function getSkuForProduct(product: Product): string {
  if (product.slug === "royal-bridal-lehenga") return "RBSL-001";
  const prefix = product.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 4);
  const num = product.id.replace(/\D/g, "").padStart(3, "0");
  return `${prefix}-${num}`;
}

function getDurationPricing(product: Product): Record<RentalDuration, number> {
  if (product.slug === "royal-bridal-lehenga") {
    return { 3: 4999, 5: 6499, 7: 7999 };
  }
  return {
    3: product.pricePer3Days,
    5: Math.round((product.pricePer3Days * 1.3) / 50) * 50,
    7: Math.round((product.pricePer3Days * 1.6) / 50) * 50,
  };
}

function getComparePrice(product: Product): number {
  if (product.slug === "royal-bridal-lehenga") return 12999;
  return Math.round((product.pricePer3Days * 2.55) / 100) * 100 - 1;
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
  const sku = getSkuForProduct(product);
  const pricingMap = useMemo(() => getDurationPricing(product), [product]);
  const comparePrice = useMemo(() => getComparePrice(product), [product]);

  // Build 5 gallery items (including video preview thumbnail)
  const galleryItems = useMemo(() => {
    const imgs = [...product.images];
    const fallbackExtras = [
      "/images/hero/hero-bridal.jpg",
      "/images/products/ivory-pearl-lehenga.jpg",
      "/images/products/emerald-velvet-lehenga.jpg",
      "/images/boutique/interior.jpg",
    ];
    for (const extra of fallbackExtras) {
      if (imgs.length >= 4) break;
      if (!imgs.includes(extra)) imgs.push(extra);
    }
    return [
      ...imgs.slice(0, 4).map((src, i) => ({
        id: `img-${i}`,
        type: "image" as const,
        src,
        label:
          i === 0
            ? "Front view"
            : i === 1
              ? "Back view"
              : i === 2
                ? "Embroidery close-up"
                : "Fabric detail",
      })),
      {
        id: "vid-1",
        type: "video" as const,
        src: imgs[0],
        label: "Product video preview",
      },
    ];
  }, [product]);

  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  // Selection state
  const defaultSize: OutfitSize = product.availableSizes.includes("M")
    ? "M"
    : (product.availableSizes[0] ?? "M");
  const [selectedSize, setSelectedSize] = useState<OutfitSize>(defaultSize);
  const [duration, setDuration] = useState<RentalDuration>(3);

  // Rental date state (client-safe initialization)
  const [minDate, setMinDate] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [dateError, setDateError] = useState<string | null>(null);
  const [availabilityMsg, setAvailabilityMsg] = useState<string | null>(null);

  useEffect(() => {
    const today = startOfDay(new Date());
    const min = format(addDays(today, 1), "yyyy-MM-dd");
    setMinDate(min);
  }, []);

  const handlePickupChange = (val: string) => {
    setPickupDate(val);
    setAvailabilityMsg(null);
    if (!val) {
      setReturnDate("");
      setDateError(null);
      return;
    }
    const parsed = parseISO(val);
    if (isBefore(startOfDay(parsed), startOfDay(new Date()))) {
      setDateError("Pickup date cannot be in the past.");
      setReturnDate("");
      return;
    }
    setDateError(null);
    setReturnDate(format(addDays(parsed, duration), "yyyy-MM-dd"));
  };

  const handleDurationChange = (nextDuration: RentalDuration) => {
    setDuration(nextDuration);
    setAvailabilityMsg(null);
    if (pickupDate) {
      try {
        setReturnDate(
          format(addDays(parseISO(pickupDate), nextDuration), "yyyy-MM-dd")
        );
      } catch {
        // ignore parse errors
      }
    }
  };

  const currentPrice = pricingMap[duration];
  const discountPct =
    duration === 3 && comparePrice > currentPrice
      ? Math.round(((comparePrice - currentPrice) / comparePrice) * 100)
      : Math.max(
          0,
          Math.round(((comparePrice - currentPrice) / comparePrice) * 100)
        );

  const handleCheckAvailability = () => {
    if (!pickupDate || !returnDate) {
      setDateError("Please select a pickup date first to check availability.");
      setAvailabilityMsg(null);
      return;
    }
    setDateError(null);
    setAvailabilityMsg(
      `Preview availability check: Size ${selectedSize} is open for ${pickupDate} to ${returnDate}. Live boutique inventory sync is pending backend connection.`
    );
  };

  const handleBookNow = () => {
    const effectivePickup =
      pickupDate || format(addDays(new Date(), 5), "yyyy-MM-dd");
    const effectiveReturn =
      returnDate ||
      format(addDays(parseISO(effectivePickup), duration), "yyyy-MM-dd");
    const effectiveEvent = format(
      addDays(parseISO(effectivePickup), 1),
      "yyyy-MM-dd"
    );

    if (
      pickupDate &&
      isBefore(startOfDay(parseISO(pickupDate)), startOfDay(new Date()))
    ) {
      setDateError("Please choose a valid future pickup date.");
      return;
    }

    addToCart({
      id: `${product.id}-${selectedSize}-${effectivePickup}-${duration}`,
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      productImage: product.images[0],
      size: selectedSize,
      duration,
      eventDate: effectiveEvent,
      pickupDate: effectivePickup,
      returnDate: effectiveReturn,
      rentalPrice: currentPrice,
      securityDeposit:
        product.slug === "royal-bridal-lehenga" ? 2000 : product.securityDeposit,
    });
    router.push("/checkout");
  };

  // Virtual Try-On Floating Panel
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const [tryOnOutfitId, setTryOnOutfitId] = useState(product.id);
  const [tryOnPhoto, setTryOnPhoto] = useState<string | null>(null);
  const [tryOnLoading, setTryOnLoading] = useState(false);
  const [tryOnResult, setTryOnResult] = useState<TryOnResponse | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const tryOnOutfits = useMemo(() => PRODUCTS.slice(0, 4), []);

  const handleTryOnUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setTryOnPhoto(reader.result);
        setTryOnResult(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const runTryOn = async () => {
    if (!tryOnPhoto) return;
    setTryOnLoading(true);
    const res = await virtualTryOnService.generatePreview({
      userImageDataUrl: tryOnPhoto,
      outfitId: tryOnOutfitId,
      size: selectedSize,
    });
    setTryOnResult(res);
    setTryOnLoading(false);
  };

  // Lower Tabs
  const [activeTab, setActiveTab] = useState<InfoTab>("details");
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  // Recommendations Swiper ref
  const recSwiperRef = useRef<SwiperType | null>(null);
  const recProducts = useMemo(() => {
    const pool = related.length >= 3 ? related : PRODUCTS.filter((p) => p.id !== product.id);
    return pool.slice(0, 4);
  }, [related, product.id]);

  const activeMedia = galleryItems[activeMediaIdx] ?? galleryItems[0];
  const displayRating = product.slug === "royal-bridal-lehenga" ? "4.8" : product.rating.toFixed(1);
  const displayRentals = product.slug === "royal-bridal-lehenga" ? 126 : product.rentalCount;

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-5 sm:py-8 overflow-x-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-[#6D716B] mb-5 sm:mb-6"
        >
          <Link href="/" className="hover:text-[#064442] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#B18B35]" />
          <Link
            href="/collections"
            className="hover:text-[#064442] transition-colors"
          >
            Collections
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#B18B35]" />
          <Link
            href={`/collections/${product.collectionSlug}`}
            className="hover:text-[#064442] transition-colors"
          >
            {product.collectionName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#B18B35]" />
          <span className="font-medium text-[#172D2B]">{product.name}</span>
        </nav>

        {/* Main Two-Column Product Section (~48% / ~52%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* LEFT: Gallery (~48%) */}
          <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3.5">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible no-scrollbar sm:w-[90px] shrink-0">
              {galleryItems.map((media, idx) => {
                const isActive = idx === activeMediaIdx;
                return (
                  <button
                    key={media.id}
                    type="button"
                    onClick={() => setActiveMediaIdx(idx)}
                    aria-label={media.label}
                    className={cn(
                      "relative w-[76px] sm:w-[90px] aspect-[3/4] rounded-xl overflow-hidden border-2 shrink-0 bg-[#F5EFE0] cursor-pointer transition-all",
                      isActive
                        ? "border-[#064442] ring-1 ring-[#064442]/30"
                        : "border-[#E7DFCF] opacity-80 hover:opacity-100 hover:border-[#B18B35]"
                    )}
                  >
                    <Image
                      src={media.src}
                      alt={media.label}
                      fill
                      sizes="90px"
                      className="object-cover object-top"
                    />
                    {media.type === "video" && (
                      <span className="absolute inset-0 bg-[#064442]/45 flex items-center justify-center">
                        <span className="h-8 w-8 rounded-full bg-white/90 text-[#064442] flex items-center justify-center">
                          <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Main Product Image */}
            <div className="relative flex-1 aspect-[3/4] sm:min-h-[540px] rounded-2xl overflow-hidden border border-[#E7DFCF] bg-[#F5EFE0] shadow-xs">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMedia.id}
                  initial={{ opacity: 0.25 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeMedia.src}
                    alt={`${product.name} — ${activeMedia.label}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                  {activeMedia.type === "video" && (
                    <div className="absolute inset-0 bg-[#064442]/50 flex flex-col items-center justify-center p-6 text-center text-white">
                      <div className="h-14 w-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/50 flex items-center justify-center mb-3">
                        <Play className="h-6 w-6 fill-white ml-0.5" />
                      </div>
                      <p className="font-display text-lg font-semibold">
                        Video Preview Slot
                      </p>
                      <p className="text-xs text-white/80 mt-1 max-w-[220px]">
                        Connect a boutique reel URL to play the garment drape
                        video here.
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Top-Right Wishlist */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={cn(
                  "absolute top-3.5 right-3.5 z-20 h-10 w-10 rounded-full flex items-center justify-center shadow-md cursor-pointer transition-colors",
                  wishlisted
                    ? "bg-[#064442] text-[#D4B86A]"
                    : "bg-white/92 text-[#064442] hover:bg-white"
                )}
              >
                <Heart
                  className={cn("h-4.5 w-4.5", wishlisted && "fill-[#D4B86A]")}
                />
              </motion.button>

              {/* Bottom-Right Zoom / Fullscreen */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Full screen preview"
                className="absolute bottom-3.5 right-3.5 z-20 h-10 w-10 rounded-full bg-white/92 text-[#064442] flex items-center justify-center shadow-md hover:bg-white cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" />
              </button>

              {/* Bottom-Centre Virtual Try-On button */}
              <button
                type="button"
                onClick={() => setTryOnOpen((v) => !v)}
                className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 h-10 px-5 rounded-full bg-[#064442]/92 backdrop-blur-sm text-white text-xs sm:text-sm font-medium border border-[#D4B86A]/60 shadow-lg inline-flex items-center gap-2 hover:bg-[#0C5753] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Camera className="h-4 w-4 text-[#D4B86A]" />
                <span>Virtual Try-On</span>
              </button>

              {/* Floating Virtual Try-On Panel */}
              <AnimatePresence>
                {tryOnOpen && (
                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{ duration: 0.22 }}
                    className="absolute top-3 right-3 bottom-16 z-30 w-[260px] sm:w-[275px] bg-[#FBF8F0] rounded-2xl border border-[#B18B35]/45 shadow-2xl overflow-hidden flex flex-col"
                  >
                    {/* Teal Title Bar */}
                    <div className="bg-[#064442] text-white px-4 py-2.5 flex items-center justify-between">
                      <span className="font-display text-sm font-semibold">
                        Virtual Try-On
                      </span>
                      <button
                        type="button"
                        onClick={() => setTryOnOpen(false)}
                        aria-label="Close Virtual Try-On"
                        className="text-white/80 hover:text-white cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="p-3 flex-1 flex flex-col gap-2.5 overflow-y-auto">
                      <div className="relative flex-1 min-h-[175px] rounded-xl border border-dashed border-[#B18B35]/50 bg-white overflow-hidden flex items-center justify-center">
                        {tryOnPhoto ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={tryOnPhoto}
                            alt="Uploaded customer photo"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="text-center p-3">
                            <Camera className="h-6 w-6 text-[#B18B35] mx-auto mb-1.5" />
                            <p className="text-[11px] font-medium text-[#064442]">
                              Upload photo to preview
                            </p>
                            <p className="text-[10px] text-[#6D716B] mt-0.5">
                              Preview mode (no live AI API connected)
                            </p>
                          </div>
                        )}
                        <div className="absolute bottom-2 right-2 flex gap-1.5">
                          <button
                            type="button"
                            onClick={runTryOn}
                            disabled={!tryOnPhoto || tryOnLoading}
                            aria-label="Regenerate preview"
                            className="h-7 w-7 rounded-full bg-white/95 text-[#064442] shadow flex items-center justify-center disabled:opacity-40 cursor-pointer"
                          >
                            {tryOnLoading ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <RefreshCw className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => fileRef.current?.click()}
                            aria-label="Upload photo"
                            className="h-7 w-7 rounded-full bg-[#064442] text-white shadow flex items-center justify-center cursor-pointer"
                          >
                            <Upload className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        onChange={handleTryOnUpload}
                        className="hidden"
                      />

                      {tryOnResult && (
                        <p className="text-[10px] leading-snug text-[#064442] bg-[#F3EAD3] rounded-lg p-2">
                          {tryOnResult.message}
                        </p>
                      )}

                      <div>
                        <p className="text-[11px] font-semibold text-[#064442] mb-1.5">
                          Try Another Look
                        </p>
                        <div className="grid grid-cols-4 gap-1.5">
                          {tryOnOutfits.map((outfit) => (
                            <button
                              key={outfit.id}
                              type="button"
                              onClick={() => {
                                setTryOnOutfitId(outfit.id);
                                setTryOnResult(null);
                              }}
                              className={cn(
                                "relative aspect-[3/4] rounded-lg overflow-hidden border-2 cursor-pointer",
                                tryOnOutfitId === outfit.id
                                  ? "border-[#064442]"
                                  : "border-[#E7DFCF]"
                              )}
                            >
                              <Image
                                src={outfit.images[0]}
                                alt={outfit.name}
                                fill
                                sizes="56px"
                                className="object-cover object-top"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Product Information (~52%) */}
          <div className="lg:col-span-6 space-y-5">
            {/* Bestseller + SKU */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF3DF] border border-[#B18B35]/40 text-xs font-semibold text-[#B18B35]">
                <Crown className="h-3.5 w-3.5" />
                Bestseller
              </span>
              <span className="text-xs font-medium text-[#6D716B] tracking-wide">
                SKU: <strong className="text-[#172D2B]">{sku}</strong>
              </span>
            </div>

            {/* Title & Subtitle */}
            <div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-[#064442] leading-tight">
                {product.name}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-[#6D716B]">
                {product.slug === "royal-bridal-lehenga"
                  ? "Designer Bridal Lehenga with Heavy Embroidery & Elegant Detailing"
                  : product.description}
              </p>

              {/* Rating */}
              <div className="mt-3 flex items-center gap-2 text-sm">
                <div className="flex items-center gap-0.5 text-[#B18B35]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#B18B35] text-[#B18B35]"
                    />
                  ))}
                </div>
                <span className="font-semibold text-[#172D2B]">
                  {displayRating}
                </span>
                <span className="text-[#E7DFCF]">|</span>
                <span className="text-[#6D716B]">
                  {displayRentals} Rentals
                </span>
              </div>
            </div>

            {/* Pricing Row */}
            <div className="pt-4 border-t border-[#E7DFCF] space-y-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="font-price text-3xl sm:text-[2.25rem] font-extrabold text-[#064442] tracking-tight leading-none">
                  {formatINR(currentPrice)}
                </span>
                <span className="font-price text-sm font-medium text-[#6D716B]">
                  / {duration} Days
                </span>
                <span className="font-price text-base font-medium text-[#6D716B]/80 line-through ml-1">
                  {formatINR(comparePrice)}
                </span>
                {discountPct > 0 && (
                  <span className="font-price px-2.5 py-0.5 rounded-full bg-[#B18B35] text-white text-[11px] font-semibold tracking-wide">
                    {discountPct}% OFF
                  </span>
                )}
              </div>
              <p className="font-price text-xs font-medium text-[#6D716B]">
                Rental price for {duration} days (Pick-up &amp; Return) — includes dry-cleaning &amp; steam press.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FBF3DF]/80 border border-[#B18B35]/30 font-price text-xs text-[#172D2B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B18B35] shrink-0" />
                <span>
                  Refundable Security Deposit:{" "}
                  <strong className="font-bold text-[#064442]">
                    {formatINR(product.slug === "royal-bridal-lehenga" ? 2000 : product.securityDeposit)}
                  </strong>{" "}
                  <span className="text-[#6D716B]">(returned after inspection)</span>
                </span>
              </div>
            </div>

            {/* Size + Rental Duration side-by-side */}
            <div className="pt-4 border-t border-[#E7DFCF] grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Size Selection */}
              <div className="md:col-span-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-sm font-semibold text-[#172D2B]">
                    Size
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
                <div className="flex gap-2">
                  {product.sizes.map((size) => {
                    const isAvail = product.availableSizes.includes(size);
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!isAvail}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "h-11 flex-1 rounded-lg border text-sm font-semibold transition-all cursor-pointer",
                          !isAvail && "opacity-40 line-through cursor-not-allowed",
                          isSelected
                            ? "bg-[#064442] text-white border-[#064442]"
                            : "bg-white text-[#172D2B] border-[#E7DFCF] hover:border-[#B18B35]"
                        )}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Rental Duration */}
              <div className="md:col-span-7">
                <span className="block text-sm font-semibold text-[#172D2B] mb-2.5">
                  Rental Duration
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {([3, 5, 7] as RentalDuration[]).map((d) => {
                    const isSelected = duration === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => handleDurationChange(d)}
                        className={cn(
                          "relative py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer",
                          isSelected
                            ? "border-[#064442] bg-[#F3F8F7]"
                            : "border-[#E7DFCF] bg-white hover:border-[#B18B35]"
                        )}
                      >
                        {isSelected && (
                          <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-[#064442] text-white flex items-center justify-center">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                        )}
                        <p className="text-xs font-semibold text-[#172D2B]">
                          {d} Days
                        </p>
                        <p className="text-xs font-bold text-[#064442] mt-0.5">
                          {formatINR(pricingMap[d])}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Select Rental Dates */}
            <div className="pt-4 border-t border-[#E7DFCF]">
              <span className="block text-sm font-semibold text-[#172D2B] mb-2.5">
                Select Rental Dates
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-end gap-2.5">
                <div>
                  <label
                    htmlFor="pickup-date"
                    className="block text-[11px] uppercase tracking-wider text-[#6D716B] mb-1"
                  >
                    Pickup Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B18B35] pointer-events-none" />
                    <input
                      id="pickup-date"
                      type="date"
                      min={minDate}
                      value={pickupDate}
                      onChange={(e) => handlePickupChange(e.target.value)}
                      className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#E7DFCF] bg-white text-sm text-[#172D2B] focus:outline-none focus:border-[#064442]"
                    />
                  </div>
                </div>

                <div className="hidden sm:flex items-center justify-center h-11 text-[#B18B35]">
                  <ArrowRight className="h-4 w-4" />
                </div>

                <div>
                  <label
                    htmlFor="return-date"
                    className="block text-[11px] uppercase tracking-wider text-[#6D716B] mb-1"
                  >
                    Return Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B18B35] pointer-events-none" />
                    <input
                      id="return-date"
                      type="date"
                      value={returnDate}
                      readOnly
                      className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#E7DFCF] bg-[#F5EFE0]/60 text-sm text-[#172D2B]"
                    />
                  </div>
                </div>
              </div>

              {dateError && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {dateError}
                </p>
              )}
              {availabilityMsg && (
                <p className="mt-2 flex items-start gap-1.5 text-xs text-[#064442] bg-[#F3EAD3]/75 rounded-lg p-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  {availabilityMsg}
                </p>
              )}
            </div>

            {/* 3 Main Action Buttons */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <button
                type="button"
                onClick={handleBookNow}
                className="h-12 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] shadow-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-[#D4B86A]" />
                <span>Book Now</span>
              </button>

              <div className="relative">
                <span className="absolute -top-2.5 right-3 z-10 px-2 py-0.5 rounded-full bg-[#C62828] text-white text-[9px] font-bold uppercase tracking-wider shadow-sm">
                  New
                </span>
                <button
                  type="button"
                  onClick={() => setTryOnOpen(true)}
                  className="w-full h-12 rounded-xl bg-white border-[1.5px] border-[#064442] text-[#064442] text-sm font-semibold hover:bg-[#F3F8F7] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Camera className="h-4 w-4" />
                  <span>Virtual Try-On</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleCheckAvailability}
                className="h-12 rounded-xl bg-white border-[1.5px] border-[#064442] text-[#064442] text-sm font-semibold hover:bg-[#F3F8F7] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Check Availability</span>
              </button>
            </div>

            {/* Book Boutique Appointment Button */}
            <div>
              <button
                type="button"
                onClick={() => setAppointmentOpen(true)}
                className="w-full h-12 rounded-xl bg-[#FBF8F0] border-[1.5px] border-[#064442] text-[#064442] text-sm font-semibold hover:bg-[#064442] hover:text-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer group"
              >
                <CalendarDays className="h-4 w-4 text-[#B18B35] group-hover:text-[#D4B86A] transition-colors" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* 4 Product Benefits Strip */}
            <div className="pt-4 border-t border-[#E7DFCF] grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0">
              {[
                { icon: ShieldCheck, label: "Hygienically Cleaned" },
                { icon: Gift, label: "Perfect for Bridal Events" },
                { icon: Truck, label: "Timely Delivery & Pickup" },
                { icon: UserCheck, label: "In-Store Trial Available" },
              ].map((b, idx) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.label}
                    className={cn(
                      "flex flex-col items-center text-center px-2 py-1.5",
                      idx !== 0 && "sm:border-l sm:border-[#E7DFCF]"
                    )}
                  >
                    <Icon className="h-5 w-5 text-[#B18B35] mb-1.5" strokeWidth={1.7} />
                    <span className="text-[11px] font-medium text-[#172D2B] leading-snug">
                      {b.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Lower Two-Column Section: Tabs (Left) + You May Also Like (Right) */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Product Details Tabs */}
          <section
            aria-label="Product Information"
            className="lg:col-span-6 bg-white rounded-2xl border border-[#E7DFCF] overflow-hidden shadow-xs"
          >
            <div className="flex overflow-x-auto no-scrollbar border-b border-[#E7DFCF]">
              {[
                { id: "details", label: "Product Details" },
                { id: "policy", label: "Rental Policy" },
                { id: "care", label: "Care & Maintenance" },
                { id: "faqs", label: "FAQs" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as InfoTab)}
                  className={cn(
                    "px-4 sm:px-5 py-3.5 text-xs sm:text-sm whitespace-nowrap border-b-2 transition-colors cursor-pointer",
                    activeTab === t.id
                      ? "border-[#064442] text-[#064442] font-bold"
                      : "border-transparent text-[#6D716B] hover:text-[#172D2B] font-medium"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-5 sm:p-6">
              {activeTab === "details" && (
                <div className="space-y-4">
                  <p className="text-sm text-[#6D716B] leading-relaxed">
                    A stunning bridal lehenga crafted with intricate embroidery,
                    rich fabric and modern elegance. Perfect for weddings,
                    receptions and grand occasions.
                  </p>
                  <table className="w-full text-sm border-collapse">
                    <tbody className="divide-y divide-[#E7DFCF]/80">
                      {[
                        ["Fabric", product.slug === "royal-bridal-lehenga" ? "Velvet with Silk" : product.fabric],
                        ["Work", product.slug === "royal-bridal-lehenga" ? "Zari, Sequins & Thread Embroidery" : product.workDetails],
                        ["Color", product.slug === "royal-bridal-lehenga" ? "Deep Maroon" : product.color],
                        ["Set Includes", product.slug === "royal-bridal-lehenga" ? "Lehenga, Blouse, Dupatta" : product.includes.join(", ")],
                        ["Occasion", product.slug === "royal-bridal-lehenga" ? "Wedding, Reception, Bridal Events" : product.occasion.join(", ")],
                      ].map(([attr, val]) => (
                        <tr key={attr}>
                          <td className="py-2.5 pr-4 font-semibold text-[#064442] w-1/3">
                            {attr}
                          </td>
                          <td className="py-2.5 text-[#172D2B]">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "policy" && (
                <ul className="space-y-2.5 text-sm text-[#6D716B] leading-relaxed list-disc pl-5">
                  <li>Standard rental durations: 3, 5, or 7 days (pick-up &amp; return).</li>
                  <li>Refundable security deposit returned within 2–3 business days after inspection.</li>
                  <li>Minor normal wear is covered; major stains or damage may attract repair charges.</li>
                  <li>Late returns may incur additional per-day charges if not scheduled in advance.</li>
                </ul>
              )}

              {activeTab === "care" && (
                <ul className="space-y-2.5 text-sm text-[#6D716B] leading-relaxed list-disc pl-5">
                  <li>Do not wash, iron, or dry-clean the garment yourself — complimentary care is included.</li>
                  <li>Avoid spraying perfume directly over zari, dabka, or metallic embroidery.</li>
                  <li>Store in the provided breathable Ranisa garment bag on the padded hanger.</li>
                  <li>Return all included dupattas and fitted blouses together.</li>
                </ul>
              )}

              {activeTab === "faqs" && (
                <div className="space-y-2.5">
                  {FAQS.slice(0, 4).map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="rounded-xl border border-[#E7DFCF] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-sm font-semibold text-[#064442] cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 text-[#B18B35] shrink-0 transition-transform",
                              isOpen && "rotate-180"
                            )}
                          />
                        </button>
                        {isOpen && (
                          <p className="px-4 pb-3.5 text-xs sm:text-sm text-[#6D716B] leading-relaxed">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* You May Also Like Carousel */}
          <section aria-label="You May Also Like" className="lg:col-span-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 flex-1">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#064442] whitespace-nowrap">
                  You May Also Like
                </h2>
                <span className="h-px flex-1 bg-gradient-to-r from-[#B18B35]/70 to-transparent" />
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => recSwiperRef.current?.slidePrev()}
                  aria-label="Previous recommendation"
                  className="h-8 w-8 rounded-full border border-[#E7DFCF] bg-white text-[#064442] flex items-center justify-center hover:bg-[#064442] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => recSwiperRef.current?.slideNext()}
                  aria-label="Next recommendation"
                  className="h-8 w-8 rounded-full border border-[#E7DFCF] bg-white text-[#064442] flex items-center justify-center hover:bg-[#064442] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <Swiper
              modules={[Navigation]}
              spaceBetween={14}
              slidesPerView={2}
              breakpoints={{
                640: { slidesPerView: 3, spaceBetween: 16 },
              }}
              onBeforeInit={(swiper) => {
                recSwiperRef.current = swiper;
              }}
            >
              {recProducts.map((p) => {
                const liked = mounted && wishlistIds.includes(p.id);
                return (
                  <SwiperSlide key={p.id}>
                    <article className="bg-white rounded-2xl border border-[#E7DFCF] overflow-hidden shadow-xs group">
                      <div className="relative aspect-[3/4] bg-[#F5EFE0] overflow-hidden">
                        <Link href={`/product/${p.slug}`} className="block w-full h-full">
                          <Image
                            src={p.images[0]}
                            alt={p.name}
                            fill
                            sizes="(max-width: 640px) 48vw, 22vw"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(p.id)}
                          aria-label="Toggle wishlist"
                          className={cn(
                            "absolute top-2.5 right-2.5 h-8 w-8 rounded-full flex items-center justify-center shadow-sm cursor-pointer",
                            liked
                              ? "bg-[#064442] text-[#D4B86A]"
                              : "bg-white/90 text-[#064442]"
                          )}
                        >
                          <Heart className={cn("h-3.5 w-3.5", liked && "fill-[#D4B86A]")} />
                        </button>
                      </div>
                      <div className="p-3">
                        <Link
                          href={`/product/${p.slug}`}
                          className="block font-display text-sm font-semibold text-[#172D2B] line-clamp-1 hover:text-[#064442]"
                        >
                          {p.name}
                        </Link>
                        <p className="font-price mt-1 text-xs sm:text-sm font-bold text-[#064442]">
                          {formatINR(p.pricePer3Days)}{" "}
                          <span className="font-medium text-[#6D716B] text-[11px]">
                            / 3 Days
                          </span>
                        </p>
                      </div>
                    </article>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </section>
        </div>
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
            aria-label="Close fullscreen preview"
            className="absolute top-5 right-5 h-10 w-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative w-full max-w-xl aspect-[3/4] max-h-[88vh]">
            <Image
              src={activeMedia.src}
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
                Size Guide (Inches)
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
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
                  <th className="py-2 text-center">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7DFCF]/70 text-[#172D2B]">
                {[
                  ["S", "34\"", "28\"", "41\""],
                  ["M", "36\"", "30\"", "42\""],
                  ["L", "38\"", "32\"", "42.5\""],
                  ["XL", "40\"", "34\"", "43\""],
                ].map(([sz, b, w, l]) => (
                  <tr key={sz}>
                    <td className="py-2.5 font-semibold">{sz}</td>
                    <td className="py-2.5 text-center">{b}</td>
                    <td className="py-2.5 text-center">{w}</td>
                    <td className="py-2.5 text-center">{l}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-[#6D716B]">
              Complimentary minor temporary fitting adjustments are available at
              our Vadodara boutique.
            </p>
          </div>
        </div>
      )}
      <BookAppointmentModal
        open={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
        product={product}
      />
    </div>
  );
}
