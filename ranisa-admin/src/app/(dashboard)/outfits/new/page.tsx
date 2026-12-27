"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";

export default function AddOutfitPage() {
  const router = useRouter();
  const addOutfit = useAdminStore((s) => s.addOutfit);
  const [name, setName] = useState("");
  const [sku, setSku] = useState("RNJ-");
  const [category, setCategory] = useState("Bridal Lehengas");
  const [color, setColor] = useState("Maroon");
  const [price3Days, setPrice3Days] = useState(4999);
  const [deposit, setDeposit] = useState(2000);
  const [stockQty, setStockQty] = useState(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !sku) return;
    addOutfit({
      id: `OUT-${Date.now()}`,
      sku,
      name,
      category,
      color,
      sizes: ["S", "M", "L", "XL"],
      price3Days: Number(price3Days),
      originalValue: Number(price3Days) * 12,
      securityDeposit: Number(deposit),
      stockQty: Number(stockQty),
      rentalsCount: 0,
      status: "Available",
      image: "/images/outfits/royal-bridal-lehenga.jpg",
      featured: false,
    });
    router.push("/outfits");
  };

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-[#064442]">
          Add New Outfit
        </h1>
        <Link href="/outfits" className="text-xs font-semibold text-[#B18B35]">
          ← Back
        </Link>
      </div>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-[#E7DFCF] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <input
          required
          placeholder="Outfit Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="sm:col-span-2 h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <input
          required
          placeholder="SKU"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          className="h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        >
          <option>Bridal Lehengas</option>
          <option>Wedding Gowns</option>
          <option>Designer Sarees</option>
          <option>Chaniya Choli</option>
          <option>Party Wear</option>
          <option>Festive Wear</option>
        </select>
        <input
          placeholder="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <input
          type="number"
          placeholder="3-Day Rental Price"
          value={price3Days}
          onChange={(e) => setPrice3Days(Number(e.target.value))}
          className="h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <input
          type="number"
          placeholder="Security Deposit"
          value={deposit}
          onChange={(e) => setDeposit(Number(e.target.value))}
          className="h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <input
          type="number"
          placeholder="Stock Qty"
          value={stockQty}
          onChange={(e) => setStockQty(Number(e.target.value))}
          className="h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="h-11 px-6 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
          >
            Add Outfit to Inventory
          </button>
        </div>
      </form>
    </div>
  );
}
