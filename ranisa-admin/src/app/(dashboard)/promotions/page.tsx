"use client";

import { useState } from "react";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";

export default function PromotionsPage() {
  const coupons = useAdminStore((s) => s.coupons);
  const addCoupon = useAdminStore((s) => s.addCoupon);
  const toggleCoupon = useAdminStore((s) => s.toggleCoupon);

  const [code, setCode] = useState("");
  const [value, setValue] = useState(15);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    addCoupon({
      id: `CPN-${Date.now()}`,
      code: code.toUpperCase(),
      type: "Percentage",
      value: Number(value),
      minBooking: 3500,
      usage: 0,
      limit: 50,
      validUntil: "2027-06-30",
      active: true,
    });
    setCode("");
  };

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
        Promotions &amp; Offers
      </h1>

      <form
        onSubmit={handleAdd}
        className="bg-white rounded-2xl border border-[#E7DFCF] p-5 flex flex-wrap gap-3 items-center"
      >
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Coupon code (e.g. WEDDING15)"
          className="h-10 px-3.5 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] text-sm flex-1 min-w-[200px]"
        />
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="h-10 w-24 px-3 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] text-sm"
        />
        <button
          type="submit"
          className="h-10 px-5 rounded-xl bg-[#064442] text-white text-sm font-semibold cursor-pointer"
        >
          Create Coupon
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coupons.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-2xl border border-[#E7DFCF] p-5 flex items-center justify-between"
          >
            <div>
              <p className="font-display text-xl font-bold text-[#064442]">
                {c.code}
              </p>
              <p className="text-xs text-[#6D716B] mt-0.5">
                {c.type === "Percentage" ? `${c.value}% Off` : `${formatINR(c.value)} Off`} • Min {formatINR(c.minBooking)}
              </p>
              <p className="text-[11px] text-[#6D716B]">
                Used {c.usage}/{c.limit} • Valid till {c.validUntil}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleCoupon(c.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                c.active
                  ? "bg-[#E8F6EE] text-[#159447]"
                  : "bg-[#F1F5F9] text-[#6D716B]"
              }`}
            >
              {c.active ? "Active" : "Paused"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
