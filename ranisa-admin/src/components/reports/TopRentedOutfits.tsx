"use client";

import Image from "next/image";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";

export function TopRentedOutfits() {
  const outfits = useAdminStore((s) => s.outfits);
  const top5 = [...outfits]
    .sort((a, b) => b.rentalsCount - a.rentalsCount)
    .slice(0, 5);

  return (
    <div className="bg-white rounded-2xl border border-[#E8E3D5] p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#064442]">
            Most Rented Outfits
          </h2>
          <p className="text-xs text-[#77766F]">Top 5 performers by demand</p>
        </div>
        <Link
          href="/outfits"
          className="text-xs font-semibold text-[#B18B35] hover:text-[#064442]"
        >
          View All →
        </Link>
      </div>

      <div className="space-y-3">
        {top5.map((o, idx) => (
          <Link
            key={o.id}
            href={`/outfits/${o.id}`}
            className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] hover:border-[#B18B35] transition-colors"
          >
            <span className="text-xs font-bold text-[#B18B35] w-5 text-center shrink-0">
              #{idx + 1}
            </span>
            <div className="relative h-12 w-10 rounded-lg overflow-hidden shrink-0 bg-[#F5EFE0]">
              <Image
                src={o.image}
                alt={o.name}
                fill
                sizes="40px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs sm:text-sm font-semibold text-[#172D2B] truncate">
                {o.name}
              </p>
              <p className="text-[11px] text-[#77766F] truncate">
                {o.sku} • {o.category}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs font-bold text-[#064442]">
                {formatINR(o.rentalsCount * o.price3Days)}
              </p>
              <p className="text-[10px] text-[#77766F]">
                {o.rentalsCount} rentals
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
