"use client";

import { useAdminStore } from "@/store/admin.store";

export default function FeaturedOutfitsPage() {
  const outfits = useAdminStore((s) => s.outfits);
  const toggleFeatured = useAdminStore((s) => s.toggleOutfitFeatured);
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">Featured Outfits</h1>
      <div className="space-y-3">
        {outfits.map((o) => (
          <div key={o.id} className="bg-white rounded-2xl border border-[#E7DFCF] p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-[#064442]">{o.name}</p>
              <p className="text-xs text-[#6D716B]">{o.sku} • {o.category}</p>
            </div>
            <button
              type="button"
              onClick={() => toggleFeatured(o.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                o.featured ? "bg-[#FBF3DF] text-[#B18B35]" : "bg-[#F1F5F9] text-[#6D716B]"
              }`}
            >
              {o.featured ? "Featured" : "Standard"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
