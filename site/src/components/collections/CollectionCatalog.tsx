"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { OutfitSize, Product } from "@/types";
import { COLORS } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { ProductCard } from "@/components/ui/ProductCard";
import { cn } from "@/lib/utils";

interface CollectionCatalogProps {
  products: Product[];
  fixedCollectionSlug?: string;
}

const SIZES: OutfitSize[] = ["S", "M", "L", "XL"];

export function CollectionCatalog({
  products,
  fixedCollectionSlug,
}: CollectionCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    fixedCollectionSlug ?? "all"
  );
  const [selectedSize, setSelectedSize] = useState<OutfitSize | "all">("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-asc" | "price-desc" | "popular"
  >("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== "all") {
      list = list.filter((p) => p.collectionSlug === selectedCategory);
    }
    if (selectedSize !== "all") {
      list = list.filter((p) => p.availableSizes.includes(selectedSize));
    }
    if (selectedColor !== "all") {
      list = list.filter((p) => p.color === selectedColor);
    }
    list = list.filter((p) => p.pricePer3Days <= maxPrice);
    if (onlyAvailable) {
      list = list.filter((p) => p.isAvailable);
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.pricePer3Days - b.pricePer3Days);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.pricePer3Days - a.pricePer3Days);
    } else if (sortBy === "popular") {
      list.sort((a, b) => b.rentalCount - a.rentalCount);
    }
    return list;
  }, [
    products,
    selectedCategory,
    selectedSize,
    selectedColor,
    maxPrice,
    onlyAvailable,
    sortBy,
  ]);

  const resetFilters = () => {
    if (!fixedCollectionSlug) setSelectedCategory("all");
    setSelectedSize("all");
    setSelectedColor("all");
    setMaxPrice(6000);
    setOnlyAvailable(false);
    setSortBy("featured");
  };

  const FilterControls = (
    <div className="space-y-6">
      {!fixedCollectionSlug && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B18B35] mb-3">
            Category
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                selectedCategory === "all"
                  ? "bg-[#064442] text-white border-[#064442]"
                  : "bg-white text-[#172D2B] border-[#E7DFCF] hover:border-[#B18B35]"
              )}
            >
              All
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setSelectedCategory(col.slug)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                  selectedCategory === col.slug
                    ? "bg-[#064442] text-white border-[#064442]"
                    : "bg-white text-[#172D2B] border-[#E7DFCF] hover:border-[#B18B35]"
                )}
              >
                {col.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B18B35] mb-3">
          Size
        </h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSelectedSize("all")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer",
              selectedSize === "all"
                ? "bg-[#064442] text-white border-[#064442]"
                : "bg-white text-[#172D2B] border-[#E7DFCF]"
            )}
          >
            All
          </button>
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSelectedSize(s)}
              className={cn(
                "w-10 h-8 rounded-lg text-xs font-medium border cursor-pointer transition-colors",
                selectedSize === s
                  ? "bg-[#064442] text-white border-[#064442]"
                  : "bg-white text-[#172D2B] border-[#E7DFCF] hover:border-[#B18B35]"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B18B35] mb-3">
          Colour
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedColor("all")}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer",
              selectedColor === "all"
                ? "bg-[#064442] text-white border-[#064442]"
                : "bg-white text-[#172D2B] border-[#E7DFCF]"
            )}
          >
            All
          </button>
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setSelectedColor(color)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors",
                selectedColor === color
                  ? "bg-[#064442] text-white border-[#064442]"
                  : "bg-white text-[#172D2B] border-[#E7DFCF] hover:border-[#B18B35]"
              )}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B18B35]">
            Max Rent / 3 Days
          </h3>
          <span className="text-sm font-semibold text-[#064442]">
            ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </div>
        <input
          type="range"
          min={2000}
          max={6000}
          step={250}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#064442] cursor-pointer"
        />
      </div>

      <label className="flex items-center gap-2.5 text-sm text-[#172D2B] cursor-pointer">
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={(e) => setOnlyAvailable(e.target.checked)}
          className="h-4 w-4 rounded accent-[#064442]"
        />
        <span>Available outfits only</span>
      </label>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full py-2.5 rounded-full border border-[#E7DFCF] text-xs font-medium text-[#064442] hover:bg-[#F3EAD3]/70 transition-colors cursor-pointer"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:col-span-3">
        <div className="sticky top-28 bg-white rounded-2xl border border-[#E7DFCF] p-6 shadow-xs">
          <h2 className="font-display text-xl font-semibold text-[#064442] mb-5 pb-3 border-b border-[#E7DFCF]">
            Refine Selection
          </h2>
          {FilterControls}
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E7DFCF]">
          <p className="text-sm text-[#6D716B]">
            Showing{" "}
            <span className="font-semibold text-[#064442]">
              {filtered.length}
            </span>{" "}
            designer {filtered.length === 1 ? "outfit" : "outfits"}
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white border border-[#E7DFCF] text-xs font-medium text-[#064442] cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as
                    | "featured"
                    | "price-asc"
                    | "price-desc"
                    | "popular"
                )
              }
              aria-label="Sort outfits"
              className="h-9 px-3.5 rounded-full bg-white border border-[#E7DFCF] text-xs sm:text-sm text-[#172D2B] focus:outline-none focus:border-[#B18B35] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="popular">Most Rented</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E7DFCF] p-12 text-center">
            <p className="font-display text-xl text-[#064442] mb-2">
              No outfits match your current filters
            </p>
            <p className="text-sm text-[#6D716B] mb-5">
              Try clearing a filter or increasing your maximum rental price.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="h-10 px-6 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="absolute inset-0 bg-[#064442]/45"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative ml-auto w-[86%] max-w-sm bg-[#FBF8F0] h-full p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7DFCF]">
              <h2 className="font-display text-xl font-semibold text-[#064442]">
                Filter Outfits
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="h-9 w-9 rounded-full flex items-center justify-center text-[#064442] hover:bg-[#F3EAD3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterControls}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full h-11 rounded-full bg-[#064442] text-white text-sm font-medium"
            >
              View {filtered.length} Outfits
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
