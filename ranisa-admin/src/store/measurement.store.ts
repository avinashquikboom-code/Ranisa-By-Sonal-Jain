"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  FlareOption,
  MeasurementUnit,
  MeasurementsValues,
  OutfitType,
} from "@/lib/fabricEstimation";

export interface MeasurementRecord {
  id: string;
  customerId: string;
  customerName: string;
  phone: string;
  outfitType: OutfitType;
  unit: MeasurementUnit;
  values: MeasurementsValues;
  flare: FlareOption;
  totalFabricMeters: number;
  createdAt: string;
  updatedAt: string;
}

export interface MeasurementTemplate {
  id: string;
  name: string;
  outfitType: OutfitType;
  unit: MeasurementUnit;
  values: MeasurementsValues;
  flare: FlareOption;
}

export const DEFAULT_MEASUREMENTS_INCH: MeasurementsValues = {
  shoulder: 14.5,
  bust: 36,
  underBust: 30,
  blouseLength: 15,
  armhole: 16,
  sleeveLength: 10,
  sleeveRound: 11.5,
  waist: 29,
  hip: 39,
  lehengaLength: 42,
  dupattaLength: 98,
  dupattaWidth: 44,
};

interface MeasurementStore {
  records: MeasurementRecord[];
  templates: MeasurementTemplate[];
  addRecord: (r: MeasurementRecord) => void;
  deleteRecord: (id: string) => void;
  addTemplate: (t: MeasurementTemplate) => void;
  deleteTemplate: (id: string) => void;
}

export const useMeasurementStore = create<MeasurementStore>()(
  persist(
    (set) => ({
      records: [
        {
          id: "MSR-101",
          customerId: "CUST-001",
          customerName: "Priya Sharma",
          phone: "+91 98765 43210",
          outfitType: "Bridal Lehenga",
          unit: "inch",
          values: DEFAULT_MEASUREMENTS_INCH,
          flare: "16 Kali",
          totalFabricMeters: 15.84,
          createdAt: "2027-01-12",
          updatedAt: "2027-01-12",
        },
        {
          id: "MSR-102",
          customerId: "CUST-002",
          customerName: "Neha Patel",
          phone: "+91 98250 11223",
          outfitType: "Gown",
          unit: "inch",
          values: { ...DEFAULT_MEASUREMENTS_INCH, bust: 34, waist: 27, lehengaLength: 56 },
          flare: "12 Kali",
          totalFabricMeters: 11.42,
          createdAt: "2027-01-10",
          updatedAt: "2027-01-11",
        },
      ],
      templates: [
        {
          id: "TPL-1",
          name: "Standard Size M — Bridal Lehenga",
          outfitType: "Bridal Lehenga",
          unit: "inch",
          values: DEFAULT_MEASUREMENTS_INCH,
          flare: "16 Kali",
        },
        {
          id: "TPL-2",
          name: "Standard Size S — Lehenga Choli",
          outfitType: "Lehenga Choli",
          unit: "inch",
          values: { ...DEFAULT_MEASUREMENTS_INCH, bust: 34, waist: 27, hip: 37, blouseLength: 14 },
          flare: "12 Kali",
        },
      ],
      addRecord: (r) => set((s) => ({ records: [r, ...s.records] })),
      deleteRecord: (id) =>
        set((s) => ({ records: s.records.filter((r) => r.id !== id) })),
      addTemplate: (t) => set((s) => ({ templates: [t, ...s.templates] })),
      deleteTemplate: (id) =>
        set((s) => ({ templates: s.templates.filter((t) => t.id !== id) })),
    }),
    { name: "ranisa-measurements-v1" }
  )
);
