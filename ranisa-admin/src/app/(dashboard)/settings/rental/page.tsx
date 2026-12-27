"use client";

import { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { FormField, adminInputClass } from "@/components/common/FormField";

export default function RentalSettingsPage() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Rental Configuration"
        subtitle="Set default durations, deposit policy, late return, and damage charges."
      />
      <FormCard title="Rules & Pricing Policy" icon="ri-calendar-event-line">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="Default Duration (Days)">
              <input type="number" defaultValue={3} className={adminInputClass} />
            </FormField>
            <FormField label="Min Duration (Days)">
              <input type="number" defaultValue={3} className={adminInputClass} />
            </FormField>
            <FormField label="Max Duration (Days)">
              <input type="number" defaultValue={7} className={adminInputClass} />
            </FormField>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Late Return Charge (₹ / Day)">
              <input type="number" defaultValue={500} className={adminInputClass} />
            </FormField>
            <FormField label="Standard Deposit Range">
              <input
                defaultValue="₹1,500 – ₹5,000"
                className={adminInputClass}
              />
            </FormField>
          </div>
          <FormField label="Pickup & Return Terms">
            <textarea
              rows={3}
              defaultValue="Pickup 1 day prior to event date. Complimentary dry-cleaning included. Refundable deposit returned within 2–3 business days after boutique inspection."
              className="w-full p-3.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm focus:outline-none focus:border-[#B18B35] focus:bg-white"
            />
          </FormField>
          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              className="h-11 px-7 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
            >
              Save Configuration
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#159447]">
                <i className="ri-check-line text-sm" aria-hidden="true" />
                Saved (preview)
              </span>
            )}
          </div>
        </form>
      </FormCard>
    </div>
  );
}
