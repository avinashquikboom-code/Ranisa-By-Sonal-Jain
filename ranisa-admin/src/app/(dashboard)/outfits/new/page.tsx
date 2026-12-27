"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { FormField, adminInputClass } from "@/components/common/FormField";

export default function AddOutfitPage() {
  const router = useRouter();
  const addOutfit = useAdminStore((s) => s.addOutfit);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState("");
  const [sku, setSku] = useState("RNJ-");
  const [category, setCategory] = useState("Bridal Lehengas");
  const [color, setColor] = useState("Deep Maroon");
  const [price3Days, setPrice3Days] = useState(4999);
  const [deposit, setDeposit] = useState(2000);
  const [stockQty, setStockQty] = useState(2);
  const [sizes, setSizes] = useState<Array<"S" | "M" | "L" | "XL">>(["S", "M", "L", "XL"]);
  const [description, setDescription] = useState("");
  const [previews, setPreviews] = useState<string[]>([]);

  const toggleSize = (sz: "S" | "M" | "L" | "XL") => {
    setSizes((prev) =>
      prev.includes(sz) ? prev.filter((x) => x !== sz) : [...prev, sz]
    );
  };

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    files.forEach((f) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setPreviews((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(f);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !sku) return;
    addOutfit({
      id: `OUT-${Date.now()}`,
      sku,
      name,
      category,
      color,
      sizes: sizes.length ? sizes : ["M"],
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
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Add New Outfit"
        subtitle="Register a designer piece with SKU, pricing, sizes, deposit, and images."
        action={
          <Link
            href="/outfits"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-white border border-[#E8E3D5] text-xs font-semibold text-[#064442] hover:border-[#B18B35]"
          >
            <i className="ri-arrow-left-line" />
            Back to Outfits
          </Link>
        }
      />

      <FormCard
        title="Outfit Details & Pricing"
        description="Complete all required inventory fields."
        icon="ri-t-shirt-2-line"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Outfit Name" required>
            <input
              required
              placeholder="e.g. Royal Crimson Bridal Lehenga"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={adminInputClass}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="SKU / Product Code" required>
              <input
                required
                placeholder="RNJ-105"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Category" required>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={adminInputClass}
              >
                <option>Bridal Lehengas</option>
                <option>Wedding Gowns</option>
                <option>Designer Sarees</option>
                <option>Chaniya Choli</option>
                <option>Party Wear</option>
                <option>Festive Wear</option>
              </select>
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <FormField label="Colour">
              <input
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Rental Price (₹/3d)" required>
              <input
                type="number"
                value={price3Days}
                onChange={(e) => setPrice3Days(Number(e.target.value))}
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Security Deposit (₹)" required>
              <input
                type="number"
                value={deposit}
                onChange={(e) => setDeposit(Number(e.target.value))}
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Available Qty" required>
              <input
                type="number"
                min={1}
                value={stockQty}
                onChange={(e) => setStockQty(Number(e.target.value))}
                className={adminInputClass}
              />
            </FormField>
          </div>

          <FormField label="Available Sizes">
            <div className="flex flex-wrap gap-2">
              {(["S", "M", "L", "XL"] as const).map((sz) => {
                const active = sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    className={`h-10 w-12 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                      active
                        ? "bg-[#064442] text-white border-[#064442]"
                        : "bg-[#FBF8F0] text-[#172D2B] border-[#E8E3D5]"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </FormField>

          <FormField label="Outfit Description">
            <textarea
              rows={3}
              placeholder="Fabric, embroidery craftsmanship, included pieces, and occasion suitability..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm text-[#172D2B] focus:outline-none focus:border-[#B18B35] focus:bg-white"
            />
          </FormField>

          <FormField
            label="Outfit Images"
            hint="Upload PNG/JPG preview images (stored locally in preview mode)."
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImagePick}
              className="hidden"
            />
            <div className="flex flex-wrap gap-3">
              {previews.map((src, idx) => (
                <div
                  key={idx}
                  className="relative h-24 w-20 rounded-xl overflow-hidden border border-[#E8E3D5]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`Preview ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setPreviews((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="absolute top-1 right-1 h-5 w-5 rounded-full bg-[#D94B4B] text-white text-[10px] flex items-center justify-center cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="h-24 w-28 rounded-xl border-2 border-dashed border-[#B18B35]/50 bg-[#FBF8F0] text-[#064442] text-xs font-medium flex flex-col items-center justify-center gap-1 hover:bg-[#F3EAD3]/60 cursor-pointer"
              >
                <i className="ri-upload-cloud-2-line text-xl text-[#B18B35]" />
                Upload
              </button>
            </div>
          </FormField>

          <div className="pt-3 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="h-11 px-7 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
            >
              Add Outfit to Inventory
            </button>
            <Link
              href="/outfits"
              className="h-11 px-6 rounded-xl bg-white border border-[#E8E3D5] text-[#172D2B] text-sm font-semibold inline-flex items-center justify-center hover:bg-[#FBF8F0]"
            >
              Cancel
            </Link>
          </div>
        </form>
      </FormCard>
    </div>
  );
}
