"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { COLLECTIONS } from "@/data/collections";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CollectionSection() {
  return (
    <section
      aria-label="Shop By Collection"
      className="py-14 sm:py-16 lg:py-20 bg-[#FBF8F0]"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <SectionHeading title="Shop By Collection" />

        {/* Desktop: 6 cards in one row; Mobile: horizontal scrollable carousel */}
        <div className="flex overflow-x-auto gap-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-6 lg:gap-4 xl:gap-5 lg:overflow-visible no-scrollbar snap-x snap-mandatory">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="shrink-0 w-[168px] sm:w-[196px] lg:w-auto snap-start"
            >
              <Link
                href={`/collections/${col.slug}`}
                className="group block relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#E7DFCF] shadow-[0_4px_14px_rgba(6,68,66,0.06)] hover:shadow-[0_12px_26px_rgba(6,68,66,0.14)] transition-shadow duration-300 bg-[#F5EFE0]"
              >
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  sizes="(max-width: 1024px) 200px, 16vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Deep teal label strip at bottom */}
                <div className="absolute inset-x-0 bottom-0 bg-[#064442]/92 backdrop-blur-[2px] py-2.5 sm:py-3 px-2 text-center border-t border-[#B18B35]/40 transition-colors duration-200 group-hover:bg-[#0C5753]">
                  <span className="font-display text-[13px] sm:text-sm font-semibold text-white tracking-wide">
                    {col.name}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
