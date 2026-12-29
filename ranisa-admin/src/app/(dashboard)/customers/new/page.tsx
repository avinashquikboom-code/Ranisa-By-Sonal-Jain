"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import {
  PURPOSE_OF_VISIT_OPTIONS,
  type PurposeOfVisit,
} from "@/types/admin.types";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { FormField, adminInputClass } from "@/components/common/FormField";

export default function AddCustomerPage() {
  const router = useRouter();
  const addCustomer = useAdminStore((s) => s.addCustomer);
  const customers = useAdminStore((s) => s.customers);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [purposeOfVisit, setPurposeOfVisit] = useState<PurposeOfVisit>(
    "Bridal Outfit Consultation"
  );
  const [customPurpose, setCustomPurpose] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !dob) {
      setError("Please fill in all required customer details.");
      return;
    }
    if (purposeOfVisit === "Other" && !customPurpose.trim()) {
      setError("Please specify the purpose of visit.");
      return;
    }
    setError(null);

    const nextNum = String(customers.length + 1).padStart(3, "0");
    const today = new Date().toISOString().slice(0, 10);

    addCustomer({
      id: `CUST-${nextNum}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      dob,
      purposeOfVisit,
      customPurpose:
        purposeOfVisit === "Other" ? customPurpose.trim() : undefined,
      registrationDate: today,
      source: "Admin",
      totalBookings: 0,
      totalSpent: 0,
      lastEvent: "—",
    });
    router.push("/customers");
  };

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Add Customer"
        subtitle="Register a boutique visitor manually with essential contact and visit details."
        action={
          <Link
            href="/customers"
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-white border border-[#E8E3D5] text-xs sm:text-sm font-semibold text-[#064442] hover:border-[#B18B35]"
          >
            <i className="ri-arrow-left-line" />
            Back to Customers
          </Link>
        }
      />

      <FormCard
        title="Customer Details"
        description="Complete all required fields to add a new customer record."
        icon="ri-user-add-line"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Customer Name" required>
              <input
                required
                placeholder="e.g. Ananya Desai"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={adminInputClass}
              />
            </FormField>

            <FormField label="Mobile Number" required>
              <input
                required
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={adminInputClass}
              />
            </FormField>

            <FormField label="Email Address" required>
              <input
                required
                type="email"
                placeholder="customer@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={adminInputClass}
              />
            </FormField>

            <FormField label="Date of Birth (DOB)" required>
              <input
                required
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Purpose of Visit" required>
              <select
                required
                value={purposeOfVisit}
                onChange={(e) =>
                  setPurposeOfVisit(e.target.value as PurposeOfVisit)
                }
                className={adminInputClass}
              >
                {PURPOSE_OF_VISIT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormField>

            {purposeOfVisit === "Other" && (
              <FormField label="Please Specify Purpose" required>
                <input
                  required
                  placeholder="Enter visit purpose..."
                  value={customPurpose}
                  onChange={(e) => setCustomPurpose(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>
            )}
          </div>

          {error && (
            <p className="text-xs font-medium text-[#D94B4B] bg-[#FDECEC] border border-[#D94B4B]/25 rounded-xl px-3.5 py-2.5">
              {error}
            </p>
          )}

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="h-11 px-7 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <i className="ri-check-line text-base" />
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
