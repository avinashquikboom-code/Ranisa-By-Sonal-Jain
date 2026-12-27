"use client";

import { motion } from "framer-motion";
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
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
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
      </div>
    </section>
  );
}
