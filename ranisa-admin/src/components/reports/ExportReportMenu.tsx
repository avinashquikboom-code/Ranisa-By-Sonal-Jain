"use client";

import { useState } from "react";
import { formatINR } from "@/lib/utils";

interface ExportReportMenuProps {
  dateRangeLabel: string;
  revenue: number;
  bookings: number;
}

export function ExportReportMenu({
  dateRangeLabel,
  revenue,
  bookings,
}: ExportReportMenuProps) {
  const [open, setOpen] = useState(false);

  const handleExportCsv = () => {
    const csv = [
      ["Metric", "Period", "Value"],
      ["Total Revenue", dateRangeLabel, formatINR(revenue)],
      ["Total Bookings", dateRangeLabel, String(bookings)],
      ["Average Booking Value", dateRangeLabel, formatINR(Math.round(revenue / Math.max(1, bookings)))],
      ["Total Outfits", "Current", "512"],
      ["Inventory Utilization", "Current", "84%"],
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ranisa-analytics-${dateRangeLabel.toLowerCase().replace(/\s+/g, "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  const handleExportPdf = () => {
    setOpen(false);
    window.print();
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="h-10 px-4 rounded-xl bg-[#064442] text-white text-xs sm:text-sm font-semibold hover:bg-[#0C5753] inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
      >
        <i className="ri-download-2-line text-base text-[#D4B86A]" />
        <span>Export Report</span>
        <i className="ri-arrow-down-s-line text-base" />
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-48 bg-white rounded-2xl border border-[#E8E3D5] shadow-xl p-1.5 z-40 text-xs">
          <button
            type="button"
            onClick={handleExportPdf}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#FBF8F0] text-[#172D2B] font-medium cursor-pointer"
          >
            <i className="ri-file-pdf-2-line text-base text-[#D94B4B]" />
            Export as PDF (Print)
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#FBF8F0] text-[#172D2B] font-medium cursor-pointer"
          >
            <i className="ri-file-excel-2-line text-base text-[#159447]" />
            Export Excel (CSV)
          </button>
        </div>
      )}
    </div>
  );
}
