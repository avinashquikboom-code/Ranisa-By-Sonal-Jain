"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function WishlistPage() {
  const mounted = useMounted();
  const wishlistIds = useRanisaStore((s) => s.wishlistIds);

  const savedProducts = mounted
    ? PRODUCTS.filter((p) => wishlistIds.includes(p.id))
    : [];

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <SectionHeading
          title="Your Wishlist"
          subtitle="Your curated shortlist of designer outfits for upcoming celebrations."
        />

        {savedProducts.length === 0 ? (
          <div className="max-w-lg mx-auto bg-white rounded-3xl border border-[#E7DFCF] p-10 text-center shadow-xs">
            <div className="h-14 w-14 rounded-full bg-[#F3EAD3] flex items-center justify-center mx-auto mb-4">
              <Heart className="h-6 w-6 text-[#B18B35]" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#064442]">
              No saved outfits yet
            </h3>
            <p className="mt-2 text-sm text-[#6D716B]">
              Tap the heart icon on any lehenga, gown, or saree to save it here
              for easy comparison.
            </p>
            <Link
              href="/collections"
              className="mt-6 inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
