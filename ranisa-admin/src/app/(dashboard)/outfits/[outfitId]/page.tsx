"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";
import { OutfitStatusBadge } from "@/components/shared/StatusBadge";

export default function OutfitDetailPage() {
  const { outfitId } = useParams<{ outfitId: string }>();
  const outfits = useAdminStore((s) => s.outfits);
  const outfit = outfits.find((o) => o.id === outfitId) ?? outfits[0];
  if (!outfit) return null;

  return (
    <div className="w-full min-w-0 space-y-5">
      <Link href="/outfits" className="text-xs font-semibold text-[#B18B35]">
        ← Back to Outfits
      </Link>
      <div className="bg-white rounded-2xl border border-[#E7DFCF] p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 relative aspect-[3/4] rounded-xl overflow-hidden bg-[#F5EFE0]">
          <Image
            src={outfit.image}
            alt={outfit.name}
            fill
            sizes="320px"
            className="object-cover object-top"
          />
        </div>
        <div className="md:col-span-7 space-y-3 text-sm">
          <OutfitStatusBadge status={outfit.status} />
          <h1 className="font-display text-3xl font-semibold text-[#064442]">
            {outfit.name}
          </h1>
          <p><strong className="text-[#6D716B]">SKU:</strong> {outfit.sku}</p>
          <p><strong className="text-[#6D716B]">Category:</strong> {outfit.category}</p>
          <p><strong className="text-[#6D716B]">Color:</strong> {outfit.color}</p>
          <p><strong className="text-[#6D716B]">Sizes:</strong> {outfit.sizes.join(", ")}</p>
          <p><strong className="text-[#6D716B]">3-Day Rental:</strong> {formatINR(outfit.price3Days)}</p>
          <p><strong className="text-[#6D716B]">Security Deposit:</strong> {formatINR(outfit.securityDeposit)}</p>
          <p><strong className="text-[#6D716B]">Stock Qty:</strong> {outfit.stockQty}</p>
          <p><strong className="text-[#6D716B]">Total Rentals:</strong> {outfit.rentalsCount}</p>
        </div>
      </div>
    </div>
  );
}
