"use client";

import { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { FormField, adminInputClass } from "@/components/common/FormField";

export default function StoreSettingsPage() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Store Information"
        subtitle="Configure flagship boutique address, hours, and pickup window."
      />
      <FormCard title="Boutique Details" icon="ri-store-2-line">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
          }}
          className="space-y-4"
        >
          <FormField label="Store Name">
            <input
              defaultValue="Ranisa By Sonal Jain Flagship Boutique"
              className={adminInputClass}
            />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="City">
              <input defaultValue="Vadodara" className={adminInputClass} />
            </FormField>
            <FormField label="State">
              <input defaultValue="Gujarat" className={adminInputClass} />
            </FormField>
            <FormField label="Country">
              <input defaultValue="India" className={adminInputClass} />
            </FormField>
          </div>
          <FormField label="Complete Address">
            <textarea
              rows={2}
              placeholder="Enter verified street address..."
              className="w-full p-3.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm focus:outline-none focus:border-[#B18B35] focus:bg-white"
            />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Store Hours">
              <input
                defaultValue="Mon – Sun: 11:00 AM – 8:30 PM"
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Pickup Window">
              <input
                defaultValue="10:00 AM – 7:00 PM"
                className={adminInputClass}
              />
            </FormField>
          </div>
          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              className="h-11 px-7 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
            >
              Save Store Info
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#159447]">
                <i className="ri-check-line text-sm" aria-hidden="true" />
                Updated (preview)
              </span>
            )}
          </div>
        </form>
      </FormCard>
    </div>
  );
}
