"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";

export default function AddCustomerPage() {
  const router = useRouter();
  const addCustomer = useAdminStore((s) => s.addCustomer);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Vadodara");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    addCustomer({
      id: `CUST-${Date.now()}`,
      name,
      phone,
      email: email || "customer@example.com",
      city,
      totalBookings: 0,
      totalSpent: 0,
      lastEvent: "—",
    });
    router.push("/customers");
  };

  return (
    <div className="max-w-xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-[#064442]">
          Add Customer
        </h1>
        <Link href="/customers" className="text-xs font-semibold text-[#B18B35]">
          ← Back
        </Link>
      </div>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-[#E7DFCF] p-6 space-y-4"
      >
        <input
          required
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <input
          required
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <input
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full h-10 px-3.5 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
        />
        <button
          type="submit"
          className="h-11 px-6 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
        >
          Save Customer
        </button>
      </form>
    </div>
  );
}
