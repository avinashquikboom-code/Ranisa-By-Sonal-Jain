"use client";

import { useState } from "react";
import Image from "next/image";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { FormField, adminInputClass } from "@/components/common/FormField";

export default function GeneralSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="General Settings"
        subtitle="Manage core brand identity, support contacts, and official logo."
      />
      <FormCard
        title="Brand Information"
        icon="ri-settings-3-line"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Brand Name" required>
            <input defaultValue="RANISA BY SONAL JAIN" className={adminInputClass} />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Contact Email" required>
              <input
                type="email"
                defaultValue="info@ranisabysonaljain.com"
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Support Phone" required>
              <input defaultValue="+91 98765 43210" className={adminInputClass} />
            </FormField>
          </div>

          <FormField label="Brand Logo">
            <div className="p-4 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] flex flex-wrap items-center gap-4">
              <Image
                src="/images/branding/ranisa-logo.png"
                alt="Ranisa Logo"
                width={180}
                height={60}
                className="h-12 w-auto object-contain"
              />
              <span className="text-xs text-[#77766F]">
                Active brand logo (2000×666 transparent PNG)
              </span>
            </div>
          </FormField>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              className="h-11 px-7 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
            >
              Save Changes
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#159447]">
                <i className="ri-check-line text-sm" aria-hidden="true" />
                Settings saved (preview)
              </span>
            )}
          </div>
        </form>
      </FormCard>
    </div>
  );
}
