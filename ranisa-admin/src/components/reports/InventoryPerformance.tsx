import Link from "next/link";

const METRICS = [
  { label: "Total Outfits", value: "512", icon: "ri-t-shirt-2-line", color: "text-[#064442] bg-[#064442]/10" },
  { label: "Available Inventory", value: "320", icon: "ri-check-double-line", color: "text-[#159447] bg-[#E8F6EE]" },
  { label: "Currently Rented", value: "128", icon: "ri-time-line", color: "text-[#B18B35] bg-[#FBF3DF]" },
  { label: "Under Maintenance", value: "32", icon: "ri-tools-line", color: "text-[#475569] bg-[#F1F5F9]" },
  { label: "Low Availability Alerts", value: "6", icon: "ri-error-warning-line", color: "text-[#D94B4B] bg-[#FDECEC]" },
];

export function InventoryPerformance() {
  return (
    <div className="bg-white rounded-2xl border border-[#E8E3D5] p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#064442]">
            Inventory Performance
          </h2>
          <p className="text-xs text-[#77766F]">
            Real-time boutique stock health overview
          </p>
        </div>
        <Link
          href="/outfits"
          className="text-xs font-semibold text-[#B18B35] hover:text-[#064442]"
        >
          Manage →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {METRICS.map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-[#E8E3D5] bg-[#FBF8F0] p-3.5 flex items-center gap-3"
          >
            <span
              className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${m.color}`}
            >
              <i className={`${m.icon} text-lg`} />
            </span>
            <div className="min-w-0">
              <p className="text-lg font-bold text-[#172D2B] leading-tight">
                {m.value}
              </p>
              <p className="text-[11px] text-[#77766F] truncate">{m.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
