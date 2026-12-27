"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useMeasurementStore } from "@/store/measurement.store";
import { OUTFIT_TYPES } from "@/lib/fabricEstimation";
import { PageHeader } from "@/components/common/PageHeader";

export default function CustomerMeasurementsPage() {
  const records = useMeasurementStore((s) => s.records);
  const deleteRecord = useMeasurementStore((s) => s.deleteRecord);

  const [search, setSearch] = useState("");
  const [outfitFilter, setOutfitFilter] = useState("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      const okType = outfitFilter === "All" || r.outfitType === outfitFilter;
      const okQuery =
        !q ||
        r.customerName.toLowerCase().includes(q) ||
        r.customerId.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.outfitType.toLowerCase().includes(q);
      return okType && okQuery;
    });
  }, [records, search, outfitFilter]);

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Customer Measurements"
        subtitle="Manage saved tailoring measurements across clients and outfit types."
        action={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/measurements/templates"
              className="h-10 px-4 rounded-xl bg-white border border-[#E8E3D5] text-xs sm:text-sm font-semibold text-[#064442] inline-flex items-center gap-1.5 hover:border-[#B18B35]"
            >
              <i className="ri-file-list-3-line text-[#B18B35]" />
              Templates
            </Link>
            <Link
              href="/measurements/fabric-estimation"
              className="h-10 px-5 rounded-xl bg-[#064442] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-[#0C5753]"
            >
              <i className="ri-add-line" />
              Add Measurement
            </Link>
          </div>
        }
      />

      <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customer, ID, phone, outfit..."
          className="h-10 px-3.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm w-full sm:w-80 focus:outline-none focus:border-[#B18B35]"
        />
        <select
          value={outfitFilter}
          onChange={(e) => setOutfitFilter(e.target.value)}
          className="h-10 px-3.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm cursor-pointer"
        >
          <option value="All">All Outfit Types</option>
          {OUTFIT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8E3D5] shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#77766F]">
            No measurement records found. Add a measurement to get started.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-[#FBF8F0] border-b border-[#E8E3D5] text-[11px] font-semibold uppercase tracking-wider text-[#6D716B]">
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Customer ID</th>
                  <th className="py-3 px-4">Phone</th>
                  <th className="py-3 px-4">Outfit Type</th>
                  <th className="py-3 px-4">Flare</th>
                  <th className="py-3 px-4 text-right">Est. Fabric</th>
                  <th className="py-3 px-4">Updated</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0] text-sm">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-[#FBF8F0]/60">
                    <td className="py-3.5 px-4 font-semibold text-[#064442]">
                      {r.customerName}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#6D716B]">
                      {r.customerId}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#172D2B]">
                      {r.phone}
                    </td>
                    <td className="py-3.5 px-4 font-medium">{r.outfitType}</td>
                    <td className="py-3.5 px-4 text-xs text-[#6D716B]">
                      {r.flare}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#B18B35]">
                      {r.totalFabricMeters.toFixed(2)} m
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#6D716B]">
                      {r.updatedAt}
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-1 whitespace-nowrap">
                      <Link
                        href="/measurements/fabric-estimation"
                        className="inline-flex h-8 w-8 rounded-lg items-center justify-center text-[#064442] hover:bg-[#F3EAD3]"
                        title="Open in estimator"
                      >
                        <i className="ri-edit-line" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteRecord(r.id)}
                        className="inline-flex h-8 w-8 rounded-lg items-center justify-center text-[#D94B4B] hover:bg-[#FDECEC] cursor-pointer"
                        title="Delete record"
                      >
                        <i className="ri-delete-bin-line" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
