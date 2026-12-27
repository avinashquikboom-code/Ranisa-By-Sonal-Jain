"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { FormField, adminInputClass } from "@/components/common/FormField";

export default function AddCustomerPage() {
  const router = useRouter();
  const addCustomer = useAdminStore((s) => s.addCustomer);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Vadodara");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("Gujarat");
  const [pincode, setPincode] = useState("");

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
      notes: address ? `${address}, ${state} ${pincode}` : undefined,
    });
    router.push("/customers");
  };

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Add Customer"
        subtitle="Create a new boutique client profile for faster booking and history tracking."
        action={
          <Link
            href="/customers"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-white border border-[#E8E3D5] text-xs font-semibold text-[#064442] hover:border-[#B18B35]"
          >
            <i className="ri-arrow-left-line" />
            Back to Customers
          </Link>
        }
      />

      <FormCard
        title="Customer Profile"
        description="Contact and address details for pickups, deliveries, and invoices."
        icon="ri-user-add-line"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Full Name" required>
            <input
              required
              placeholder="e.g. Ananya Desai"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={adminInputClass}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Phone Number" required>
              <input
                required
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Email Address">
              <input
                type="email"
                placeholder="customer@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
          </div>

          <FormField label="Complete Address">
            <textarea
              rows={2}
              placeholder="Flat / House No., Society, Street, Landmark"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm text-[#172D2B] focus:outline-none focus:border-[#B18B35] focus:bg-white"
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="City" required>
              <input
                placeholder="Vadodara"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
            <FormField label="State">
              <input
                placeholder="Gujarat"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Pincode">
              <input
                placeholder="390007"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="h-11 px-7 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
            >
              Save Customer
            </button>
            <Link
              href="/customers"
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
