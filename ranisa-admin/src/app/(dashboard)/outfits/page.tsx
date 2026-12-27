"use client";

import Image from "next/image";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";
import { OutfitStatusBadge } from "@/components/shared/StatusBadge";

export default function OutfitsPage() {
  const outfits = useAdminStore((s) => s.outfits);
  const toggleFeatured = useAdminStore((s) => s.toggleOutfitFeatured);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
            Outfits &amp; Inventory
          </h1>
          <p className="text-xs sm:text-sm text-[#6D716B]">
            Manage SKUs, rental pricing, stock availability, and featured outfits.
          </p>
        </div>
        <Link
          href="/outfits/new"
          className="h-10 px-5 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] inline-flex items-center gap-2"
        >
          <i className="ri-add-line" />
          Add New Outfit
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {outfits.map((o) => (
          <div
            key={o.id}
            className="bg-white rounded-2xl border border-[#E7DFCF] overflow-hidden shadow-xs flex flex-col"
          >
            <div className="relative aspect-[4/3] bg-[#F5EFE0]">
              <Image
                src={o.image}
                alt={o.name}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover object-top"
              />
              <div className="absolute top-3 left-3">
                <OutfitStatusBadge status={o.status} />
              </div>
              <button
                type="button"
                onClick={() => toggleFeatured(o.id)}
                title="Toggle featured"
                className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 flex items-center justify-center cursor-pointer"
              >
                <i
                  className={
                    o.featured
                      ? "ri-star-fill text-[#B18B35]"
                      : "ri-star-line text-[#6D716B]"
                  }
                />
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B18B35]">
                  {o.category} • {o.sku}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#064442] mt-0.5">
                  {o.name}
                </h3>
                <p className="text-xs text-[#6D716B] mt-1">
                  Stock: <strong className="text-[#172D2B]">{o.stockQty}</strong> •{" "}
                  Rentals: <strong className="text-[#172D2B]">{o.rentalsCount}</strong>
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#EFEAE0] flex items-center justify-between">
                <span className="font-bold text-[#064442]">
                  {formatINR(o.price3Days)}{" "}
                  <span className="text-[11px] font-normal text-[#6D716B]">
                    / 3 Days
                  </span>
                </span>
                <Link
                  href={`/outfits/${o.id}`}
                  className="text-xs font-semibold text-[#B18B35] hover:text-[#064442]"
                >
                  Details →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
