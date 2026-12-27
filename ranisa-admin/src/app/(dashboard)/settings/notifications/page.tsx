"use client";

import { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";

const PREFS = [
  {
    id: "new_booking",
    title: "New Booking Alerts",
    desc: "Receive an instant notification when a customer submits a new rental booking.",
  },
  {
    id: "pickup_reminder",
    title: "Pickup Reminders",
    desc: "Daily morning summary of all scheduled boutique pickups.",
  },
  {
    id: "return_due",
    title: "Return Due Alerts",
    desc: "Notify staff when rental outfits are due back for inspection.",
  },
  {
    id: "low_inventory",
    title: "Low Inventory Alerts",
    desc: "Alert when a popular SKU has 1 or fewer available pieces.",
  },
];

export default function NotificationsSettingsPage() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    new_booking: true,
    pickup_reminder: true,
    return_due: true,
    low_inventory: true,
  });
  const [saved, setSaved] = useState(false);

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Notifications"
        subtitle="Control operational alerts for bookings, pickups, returns, and stock."
      />
      <FormCard title="Alert Preferences" icon="ri-notification-3-line">
        <div className="divide-y divide-[#EFEAE0]">
          {PREFS.map((p) => {
            const on = enabled[p.id];
            return (
              <div
                key={p.id}
                className="py-4 first:pt-0 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-semibold text-[#172D2B]">
                    {p.title}
                  </p>
                  <p className="text-xs text-[#77766F] mt-0.5">{p.desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() =>
                    setEnabled((prev) => ({ ...prev, [p.id]: !prev[p.id] }))
                  }
                  className={`relative h-6 w-11 rounded-full transition-colors shrink-0 cursor-pointer ${
                    on ? "bg-[#064442]" : "bg-[#D1D5DB]"
                  }`}
                >
                  <span
                    className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                      on ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="pt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
            className="h-11 px-7 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
          >
            Save Preferences
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#159447]">
              <i className="ri-check-line text-sm" aria-hidden="true" />
              Preferences saved (preview)
            </span>
          )}
        </div>
      </FormCard>
    </div>
  );
}
