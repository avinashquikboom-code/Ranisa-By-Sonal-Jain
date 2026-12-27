"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";

export function TrendingRentals() {
  const trending = PRODUCTS.filter((p) => p.isTrending).slice(0, 4);

  return (
    <section
      aria-label="Trending Rentals"
      className="py-14 sm:py-16 lg:py-20 bg-white border-y border-[#E7DFCF]/80"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeading title="Trending Rentals" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {trending.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <ProductCard product={product} priority={idx < 2} />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 h-11 px-7 rounded-full border border-[#064442] text-[#064442] text-sm font-medium hover:bg-[#064442] hover:text-white transition-colors duration-200 group"
          >
            <span>View All Designer Outfits</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
