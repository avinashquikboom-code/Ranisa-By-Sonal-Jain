"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DEFAULT_MEASUREMENTS_INCH,
  useMeasurementStore,
} from "@/store/measurement.store";
import {
  FLARE_OPTIONS,
  OUTFIT_TYPES,
  type FlareOption,
  type OutfitType,
} from "@/lib/fabricEstimation";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { adminInputClass } from "@/components/common/FormField";

export default function MeasurementTemplatesPage() {
  const templates = useMeasurementStore((s) => s.templates);
  const addTemplate = useMeasurementStore((s) => s.addTemplate);
  const deleteTemplate = useMeasurementStore((s) => s.deleteTemplate);

  const [name, setName] = useState("");
  const [outfitType, setOutfitType] = useState<OutfitType>("Bridal Lehenga");
  const [flare, setFlare] = useState<FlareOption>("16 Kali");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addTemplate({
      id: `TPL-${Date.now()}`,
      name,
      outfitType,
      unit: "inch",
      values: DEFAULT_MEASUREMENTS_INCH,
      flare,
    });
    setName("");
  };

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Measurement Templates"
        subtitle="Create reusable default size profiles for faster bridal and festive stitching."
        action={
          <Link
            href="/measurements/fabric-estimation"
            className="h-10 px-4 rounded-xl bg-[#064442] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <i className="ri-ruler-2-line" />
            Open Estimator
          </Link>
        }
      />

      <FormCard title="Create Template" icon="ri-add-circle-line">
        <form
          onSubmit={handleCreate}
          className="grid grid-cols-1 sm:grid-cols-4 gap-3"
        >
          <input
            required
            placeholder="Template name (e.g. Size L — Bridal)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`${adminInputClass} sm:col-span-2`}
          />
          <select
            value={outfitType}
            onChange={(e) => setOutfitType(e.target.value as OutfitType)}
            className={adminInputClass}
          >
            {OUTFIT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <div className="flex gap-2">
            <select
              value={flare}
              onChange={(e) => setFlare(e.target.value as FlareOption)}
              className={adminInputClass}
            >
              {FLARE_OPTIONS.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
            <button
              type="submit"
              className="h-10 sm:h-11 px-5 rounded-xl bg-[#064442] text-white text-xs sm:text-sm font-semibold shrink-0 cursor-pointer"
            >
              Add
            </button>
          </div>
        </form>
      </FormCard>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {templates.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-2xl border border-[#E8E3D5] p-5 flex flex-col justify-between shadow-xs"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B18B35]">
                {t.outfitType} • {t.flare}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#064442] mt-1">
                {t.name}
              </h3>
              <p className="text-xs text-[#6D716B] mt-2">
                Bust: {t.values.bust} {t.unit} • Waist: {t.values.waist}{" "}
                {t.unit} • Length: {t.values.lehengaLength} {t.unit}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#EFEAE0] flex items-center justify-between">
              <Link
                href="/measurements/fabric-estimation"
                className="text-xs font-semibold text-[#064442] hover:text-[#B18B35]"
              >
                Use Template →
              </Link>
              <button
                type="button"
                onClick={() => deleteTemplate(t.id)}
                className="text-xs font-semibold text-[#D94B4B] hover:underline cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
