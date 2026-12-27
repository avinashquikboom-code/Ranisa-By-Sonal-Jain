"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import type { Product } from "@/types";
import { formatINR, cn } from "@/lib/utils";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const mounted = useMounted();
  const wishlistIds = useRanisaStore((s) => s.wishlistIds);
  const toggleWishlist = useRanisaStore((s) => s.toggleWishlist);
  const wishlisted = mounted && wishlistIds.includes(product.id);

  return (
    <article className="group bg-white rounded-2xl border border-[#E7DFCF] overflow-hidden shadow-[0_2px_12px_rgba(6,68,66,0.04)] hover:shadow-[0_12px_28px_rgba(6,68,66,0.10)] transition-shadow duration-300 flex flex-col h-full">
      {/* Image container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5EFE0]">
        <Link
          href={`/product/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Wishlist toggle button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center backdrop-blur-md transition-colors duration-200 cursor-pointer shadow-sm",
            wishlisted
              ? "bg-[#064442] text-[#D4B86A]"
              : "bg-white/90 text-[#064442] hover:bg-white"
          )}
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              wishlisted && "fill-[#D4B86A] scale-110"
            )}
          />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1">
        <Link
          href={`/product/${product.slug}`}
          className="block group-hover:text-[#0C5753] transition-colors"
        >
          <h3 className="font-display text-base sm:text-[1.08rem] font-semibold text-[#172D2B] line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <div className="mt-1.5 flex items-baseline gap-1.5">
          <span className="text-base sm:text-lg font-bold text-[#064442]">
            {formatINR(product.pricePer3Days)}
          </span>
          <span className="text-xs text-[#6D716B] font-medium">/ 3 Days</span>
        </div>

        {/* Size pills */}
        <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
          {product.sizes.map((size) => {
            const isAvailable = product.availableSizes.includes(size);
            return (
              <span
                key={size}
                className={cn(
                  "text-[11px] font-medium px-2 py-0.5 rounded border leading-none",
                  isAvailable
                    ? "border-[#E7DFCF] bg-[#FBF8F0] text-[#172D2B]"
                    : "border-[#E7DFCF]/60 bg-transparent text-[#6D716B]/50 line-through"
                )}
              >
                {size}
              </span>
            );
          })}
        </div>

        {/* Book Now CTA */}
        <div className="mt-4 pt-1">
          <Link
            href={`/product/${product.slug}#booking`}
            className="inline-flex w-full items-center justify-center gap-1.5 h-10 rounded-full bg-[#064442] text-white text-xs sm:text-sm font-medium hover:bg-[#0C5753] transition-colors duration-200 group/btn"
          >
            <span>Book Now</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
