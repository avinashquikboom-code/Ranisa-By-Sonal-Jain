"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { PRODUCTS, OCCASIONS } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [activeOccasion, setActiveOccasion] = useState<string>("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.collectionName.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.occasion.some((o) => o.toLowerCase().includes(q));
      const matchesOccasion =
        activeOccasion === "All" || p.occasion.includes(activeOccasion);
      return matchesQuery && matchesOccasion;
    });
  }, [query, activeOccasion]);

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <SectionHeading
          title="Search Outfits"
          subtitle="Find designer pieces by name, category, colour, fabric, or occasion."
        />

        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#B18B35]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bridal lehenga, maroon, saree, Navratri, reception..."
              className="w-full h-13 pl-12 pr-12 rounded-full bg-white border border-[#E7DFCF] text-sm sm:text-base text-[#172D2B] shadow-xs focus:outline-none focus:border-[#B18B35]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6D716B] hover:text-[#064442] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {["All", ...OCCASIONS].map((occ) => (
              <button
                key={occ}
                type="button"
                onClick={() => setActiveOccasion(occ)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                  activeOccasion === occ
                    ? "bg-[#064442] text-white border-[#064442]"
                    : "bg-white text-[#172D2B] border-[#E7DFCF] hover:border-[#B18B35]"
                )}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-[#6D716B] mb-6 text-center">
          {results.length} {results.length === 1 ? "result" : "results"} found
        </p>

        {results.length === 0 ? (
          <div className="max-w-lg mx-auto bg-white rounded-3xl border border-[#E7DFCF] p-10 text-center">
            <p className="font-display text-xl text-[#064442] mb-2">
              No matching outfits found
            </p>
            <p className="text-sm text-[#6D716B]">
              Try searching for &ldquo;Lehenga&rdquo;, &ldquo;Saree&rdquo;, &ldquo;Gown&rdquo;, or &ldquo;Gold&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
