"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAdminStore } from "@/store/admin.store";
import {
  DEFAULT_MEASUREMENTS_INCH,
  useMeasurementStore,
} from "@/store/measurement.store";
import {
  FLARE_OPTIONS,
  OUTFIT_TYPES,
  convertAllMeasurements,
  estimateFabricRequired,
  type FlareOption,
  type MeasurementUnit,
  type MeasurementsValues,
  type OutfitType,
} from "@/lib/fabricEstimation";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { FixedActionBar } from "@/components/common/FixedActionBar";

function OutfitMeasurementIllustration() {
  return (
    <div className="rounded-2xl bg-[#FBF8F0] border border-[#E8E3D5] p-5 flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 180 260"
        fill="none"
        className="w-full max-w-[190px] h-auto text-[#064442]"
        aria-label="Outfit measurement diagram"
      >
        {/* Neck & Shoulder */}
        <path
          d="M72 22Q90 36 108 22L134 40L128 64L118 62V86H62V62L52 64L46 40L72 22Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="#F3EAD3"
        />
        {/* Skirt / Lehenga Flare */}
        <path
          d="M62 102H118L152 240H28L62 102Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="#FFFFFF"
        />
        {/* Kali lines */}
        <path d="M90 102V240" stroke="#B18B35" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M74 102L58 240" stroke="#B18B35" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M106 102L122 240" stroke="#B18B35" strokeWidth="1" strokeDasharray="3 3" />
        {/* Guide markers */}
        <line x1="56" y1="54" x2="124" y2="54" stroke="#B18B35" strokeWidth="1.5" />
        <text x="90" y="49" textAnchor="middle" fill="#B18B35" fontSize="9" fontWeight="bold">
          BUST
        </text>
        <line x1="60" y1="102" x2="120" y2="102" stroke="#D94B4B" strokeWidth="1.5" />
        <text x="90" y="97" textAnchor="middle" fill="#D94B4B" fontSize="9" fontWeight="bold">
          WAIST
        </text>
        <line x1="162" y1="102" x2="162" y2="240" stroke="#064442" strokeWidth="1.4" />
        <text x="166" y="174" fill="#064442" fontSize="8" fontWeight="bold">
          LEN
        </text>
      </svg>
      <p className="mt-3 text-[11px] text-[#77766F] text-center">
        Guide for blouse, waist, and kali flare measurements
      </p>
    </div>
  );
}

export default function FabricEstimationPage() {
  const customers = useAdminStore((s) => s.customers);
  const addRecord = useMeasurementStore((s) => s.addRecord);
  const addTemplate = useMeasurementStore((s) => s.addTemplate);

  const [selectedCustomerId, setSelectedCustomerId] = useState(
    customers[0]?.id ?? "CUST-001"
  );
  const [outfitType, setOutfitType] = useState<OutfitType>("Bridal Lehenga");
  const [unit, setUnit] = useState<MeasurementUnit>("inch");
  const [values, setValues] = useState<MeasurementsValues>(
    DEFAULT_MEASUREMENTS_INCH
  );
  const [flare, setFlare] = useState<FlareOption>("16 Kali");
  const [includeLining, setIncludeLining] = useState(true);
  const [includeCancan, setIncludeCancan] = useState(true);
  const [blouseFabric, setBlouseFabric] = useState("Raw Silk / Velvet");
  const [lehengaFabric, setLehengaFabric] = useState("Micro Velvet");
  const [dupattaFabric, setDupattaFabric] = useState("Soft Net / Organza");
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const customer =
    customers.find((c) => c.id === selectedCustomerId) ?? customers[0];

  const handleUnitChange = (nextUnit: MeasurementUnit) => {
    if (nextUnit === unit) return;
    setValues((prev) => convertAllMeasurements(prev, unit, nextUnit));
    setUnit(nextUnit);
  };

  const updateField = (key: keyof MeasurementsValues, raw: string) => {
    const parsed = parseFloat(raw);
    setValues((prev) => ({
      ...prev,
      [key]: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0,
    }));
  };

  const estimate = useMemo(
    () =>
      estimateFabricRequired({
        outfitType,
        unit,
        values,
        flare,
        includeLining,
        includeCancan,
        blouseFabric,
        lehengaFabric,
        dupattaFabric,
      }),
    [
      outfitType,
      unit,
      values,
      flare,
      includeLining,
      includeCancan,
      blouseFabric,
      lehengaFabric,
      dupattaFabric,
    ]
  );

  const handleSaveMeasurement = () => {
    if (!customer) return;
    const today = new Date().toISOString().slice(0, 10);
    addRecord({
      id: `MSR-${Math.floor(100 + Math.random() * 900)}`,
      customerId: customer.id,
      customerName: customer.name,
      phone: customer.phone,
      outfitType,
      unit,
      values,
      flare,
      totalFabricMeters: estimate.totalMeters,
      createdAt: today,
      updatedAt: today,
    });
    setSavedMsg("Measurement saved locally (preview store).");
    setTimeout(() => setSavedMsg(null), 3000);
  };

  const handleSaveTemplate = () => {
    addTemplate({
      id: `TPL-${Date.now()}`,
      name: `${outfitType} — ${flare} Template`,
      outfitType,
      unit,
      values,
      flare,
    });
    setSavedMsg("Saved as reusable measurement template!");
    setTimeout(() => setSavedMsg(null), 3000);
  };

  const renderNumberInput = (label: string, field: keyof MeasurementsValues) => (
    <div key={field}>
      <label className="block text-[11px] font-semibold text-[#6D716B] mb-1">
        {label} ({unit})
      </label>
      <input
        type="number"
        step="0.5"
        min="0"
        value={values[field]}
        onChange={(e) => updateField(field, e.target.value)}
        className="w-full h-10 px-3 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm font-medium text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white"
      />
    </div>
  );

  return (
    <div className="w-full min-w-0 space-y-5 pb-32 sm:pb-24">
      <PageHeader
        title="Measurement & Fabric Estimation"
        subtitle="Add customer measurements and get automatic fabric calculation for outfit stitching."
        action={
          <Link
            href="/measurements/templates"
            className="h-10 px-4 rounded-xl bg-white border border-[#E8E3D5] text-xs sm:text-sm font-semibold text-[#064442] inline-flex items-center gap-1.5 hover:border-[#B18B35]"
          >
            <i className="ri-file-list-3-line text-[#B18B35]" />
            Measurement Templates
          </Link>
        }
      />

      {/* Customer Details Card */}
      <FormCard title="Customer & Outfit Details" icon="ri-user-3-line">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
              Select Customer
            </label>
            <select
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
              Mobile Number
            </label>
            <input
              readOnly
              value={customer?.phone ?? ""}
              className="w-full h-10 px-3 rounded-xl bg-[#F5EFE0]/70 border border-[#E8E3D5] text-sm text-[#172D2B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
              Customer ID
            </label>
            <input
              readOnly
              value={customer?.id ?? ""}
              className="w-full h-10 px-3 rounded-xl bg-[#F5EFE0]/70 border border-[#E8E3D5] text-sm text-[#172D2B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
              Outfit Type
            </label>
            <select
              value={outfitType}
              onChange={(e) => setOutfitType(e.target.value as OutfitType)}
              className="w-full h-10 px-3 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm"
            >
              {OUTFIT_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </FormCard>

      {/* Main Split: Measurements (Left) + Fabric Estimation Panel (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 space-y-5">
          <FormCard
            title="Measurements"
            description="Toggle between inches and centimetres — values convert automatically."
            icon="ri-ruler-2-line"
          >
            {/* Unit Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#EFEAE0]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B18B35]">
                Measurement Unit
              </span>
              <div className="inline-flex bg-[#FBF8F0] p-1 rounded-xl border border-[#E8E3D5]">
                {(
                  [
                    { id: "inch", label: "Inches (inch)" },
                    { id: "cm", label: "Centimetres (cm)" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleUnitChange(opt.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      unit === opt.id
                        ? "bg-[#064442] text-white"
                        : "text-[#6D716B]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Illustration */}
              <div className="md:col-span-4">
                <OutfitMeasurementIllustration />
              </div>

              {/* Forms */}
              <div className="md:col-span-8 space-y-5">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#064442] mb-2.5">
                    Blouse Measurements
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {renderNumberInput("Shoulder", "shoulder")}
                    {renderNumberInput("Bust", "bust")}
                    {renderNumberInput("Under Bust", "underBust")}
                    {renderNumberInput("Blouse Length", "blouseLength")}
                    {renderNumberInput("Armhole", "armhole")}
                    {renderNumberInput("Sleeve Length", "sleeveLength")}
                    {renderNumberInput("Sleeve Round", "sleeveRound")}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EFEAE0]">
                  <h3 className="font-display text-base font-semibold text-[#064442] mb-2.5">
                    Bottom / Lehenga Measurements
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {renderNumberInput("Waist", "waist")}
                    {renderNumberInput("Hip", "hip")}
                    {renderNumberInput("Lehenga Length", "lehengaLength")}
                  </div>

                  <div className="mt-3">
                    <span className="block text-[11px] font-semibold text-[#6D716B] mb-1.5">
                      Flare / Gher
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {FLARE_OPTIONS.map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setFlare(f)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                            flare === f
                              ? "bg-[#064442] text-white border-[#064442]"
                              : "bg-[#FBF8F0] text-[#172D2B] border-[#E8E3D5]"
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EFEAE0]">
                  <h3 className="font-display text-base font-semibold text-[#064442] mb-2.5">
                    Dupatta Measurements
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {renderNumberInput("Dupatta Length", "dupattaLength")}
                    {renderNumberInput("Dupatta Width", "dupattaWidth")}
                  </div>
                </div>
              </div>
            </div>
          </FormCard>
        </div>

        {/* Right: Auto-Calculated Fabric Estimation Panel */}
        <aside className="xl:col-span-4 space-y-4">
          <FormCard
            title="Fabric Estimation (Auto Calculated)"
            description="Updates live with measurements, outfit type & flare."
            icon="ri-scissors-cut-line"
          >
            <div className="space-y-3 mb-4 text-xs">
              <div className="grid grid-cols-1 gap-2">
                <input
                  value={blouseFabric}
                  onChange={(e) => setBlouseFabric(e.target.value)}
                  placeholder="Blouse fabric"
                  className="h-9 px-3 rounded-lg bg-[#FBF8F0] border border-[#E8E3D5]"
                />
                <input
                  value={lehengaFabric}
                  onChange={(e) => setLehengaFabric(e.target.value)}
                  placeholder="Lehenga fabric"
                  className="h-9 px-3 rounded-lg bg-[#FBF8F0] border border-[#E8E3D5]"
                />
                <input
                  value={dupattaFabric}
                  onChange={(e) => setDupattaFabric(e.target.value)}
                  placeholder="Dupatta fabric"
                  className="h-9 px-3 rounded-lg bg-[#FBF8F0] border border-[#E8E3D5]"
                />
              </div>
              <div className="flex flex-wrap gap-4 pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeLining}
                    onChange={(e) => setIncludeLining(e.target.checked)}
                    className="h-4 w-4 accent-[#064442]"
                  />
                  Include Lining
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeCancan}
                    onChange={(e) => setIncludeCancan(e.target.checked)}
                    className="h-4 w-4 accent-[#064442]"
                  />
                  Include Cancan
                </label>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-[#FBF8F0] border-y border-[#E8E3D5] text-[#6D716B]">
                    <th className="py-2 px-2 text-left">Part</th>
                    <th className="py-2 px-2 text-left">Fabric</th>
                    <th className="py-2 px-2 text-right">Est.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {estimate.items.map((item) => (
                    <tr key={item.part}>
                      <td className="py-2.5 px-2 font-semibold text-[#172D2B]">
                        {item.part}
                      </td>
                      <td className="py-2.5 px-2 text-[#6D716B]">
                        {item.fabricType}
                      </td>
                      <td className="py-2.5 px-2 text-right font-bold text-[#064442] whitespace-nowrap">
                        {item.meters.toFixed(2)} m
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-4 rounded-xl bg-[#064442] text-white flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-white/85">
                Total Fabric Required
              </span>
              <span className="font-display text-2xl font-bold text-[#D4B86A]">
                {estimate.totalMeters.toFixed(2)} m
              </span>
            </div>

            <p className="mt-3 text-[11px] text-[#77766F] leading-relaxed bg-[#FBF3DF]/60 border border-[#B18B35]/25 rounded-xl p-3">
              <strong>Estimated Note:</strong> Fabric consumption may vary by
              approximately ±5–10%, depending on design, work, border and flare
              preference.
            </p>
          </FormCard>
        </aside>
      </div>

      {/* Fixed Bottom Action Bar aligned to content area */}
      <FixedActionBar>
        <div className="flex items-center gap-3">
          <Link
            href="/measurements"
            className="h-10 px-4 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-xs sm:text-sm font-semibold text-[#172D2B] inline-flex items-center gap-1.5 hover:border-[#B18B35] transition-colors"
          >
            <i className="ri-arrow-left-line" />
            Back
          </Link>
          {savedMsg && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#159447]">
              <i className="ri-check-line text-sm" aria-hidden="true" />
              {savedMsg}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 ml-auto w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={handleSaveTemplate}
            className="h-10 px-4 rounded-xl bg-white border border-[#B18B35] text-[#064442] text-xs sm:text-sm font-semibold hover:bg-[#FBF3DF] transition-colors cursor-pointer"
          >
            Save as Template
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="h-10 px-4 rounded-xl bg-white border border-[#064442] text-[#064442] text-xs sm:text-sm font-semibold hover:bg-[#FBF8F0] transition-colors cursor-pointer inline-flex items-center gap-1.5"
          >
            <i className="ri-printer-line" />
            Print / PDF
          </button>
          <button
            type="button"
            onClick={handleSaveMeasurement}
            className="h-10 px-5 rounded-xl bg-[#064442] text-white text-xs sm:text-sm font-semibold hover:bg-[#0C5753] transition-colors cursor-pointer flex-1 sm:flex-none"
          >
            Save Measurement
          </button>
        </div>
      </FixedActionBar>
    </div>
  );
}
