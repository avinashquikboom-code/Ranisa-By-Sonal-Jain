import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { CollectionCatalog } from "@/components/collections/CollectionCatalog";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Designer Collections | RANISA BY SONAL JAIN",
  description:
    "Browse curated bridal lehengas, wedding gowns, designer sarees, chaniya cholis, party wear, and festive wear on rent.",
};

export default function CollectionsPage() {
  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <SectionHeading
          title="Our Designer Collections"
          subtitle="Curated heirloom craftsmanship available on flexible 3, 5, and 7 day rentals."
        />

        {/* Quick collection pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              href={`/collections/${col.slug}`}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-[#E7DFCF] bg-[#F5EFE0]"
            >
              <Image
                src={col.image}
                alt={col.name}
                fill
                sizes="(max-width: 640px) 50vw, 16vw"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#064442]/90 via-[#064442]/20 to-transparent flex items-end p-2.5">
                <span className="font-display text-xs sm:text-sm font-semibold text-white">
                  {col.name}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <CollectionCatalog products={PRODUCTS} />
      </div>
    </div>
  );
}
