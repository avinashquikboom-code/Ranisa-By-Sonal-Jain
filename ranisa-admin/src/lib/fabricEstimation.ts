export type MeasurementUnit = "cm" | "inch";

export type OutfitType =
  | "Lehenga Choli"
  | "Bridal Lehenga"
  | "Saree Blouse"
  | "Anarkali"
  | "Gown"
  | "Sharara"
  | "Custom Outfit";

export type FlareOption =
  | "8 Kali"
  | "12 Kali"
  | "16 Kali"
  | "20 Kali"
  | "24 Kali"
  | "Custom";

export interface MeasurementsValues {
  // Blouse
  shoulder: number;
  bust: number;
  underBust: number;
  blouseLength: number;
  armhole: number;
  sleeveLength: number;
  sleeveRound: number;
  // Bottom / Lehenga
  waist: number;
  hip: number;
  lehengaLength: number;
  // Dupatta
  dupattaLength: number;
  dupattaWidth: number;
}

export interface FabricLineItem {
  part: "Blouse" | "Lehenga" | "Dupatta" | "Lining (Optional)" | "Cancan";
  fabricType: string;
  meters: number;
}

export interface FabricEstimateResult {
  items: FabricLineItem[];
  totalMeters: number;
}

export const OUTFIT_TYPES: OutfitType[] = [
  "Lehenga Choli",
  "Bridal Lehenga",
  "Saree Blouse",
  "Anarkali",
  "Gown",
  "Sharara",
  "Custom Outfit",
];

export const FLARE_OPTIONS: FlareOption[] = [
  "8 Kali",
  "12 Kali",
  "16 Kali",
  "20 Kali",
  "24 Kali",
  "Custom",
];

const CM_PER_INCH = 2.54;

export function convertMeasurement(
  value: number,
  from: MeasurementUnit,
  to: MeasurementUnit
): number {
  if (from === to || !Number.isFinite(value)) return value;
  const converted =
    from === "inch" ? value * CM_PER_INCH : value / CM_PER_INCH;
  return Math.round(converted * 10) / 10;
}

export function convertAllMeasurements(
  values: MeasurementsValues,
  from: MeasurementUnit,
  to: MeasurementUnit
): MeasurementsValues {
  if (from === to) return values;
  const out = { ...values };
  (Object.keys(out) as Array<keyof MeasurementsValues>).forEach((key) => {
    out[key] = convertMeasurement(values[key], from, to);
  });
  return out;
}

const FLARE_MULTIPLIER: Record<FlareOption, number> = {
  "8 Kali": 1.0,
  "12 Kali": 1.25,
  "16 Kali": 1.5,
  "20 Kali": 1.75,
  "24 Kali": 2.0,
  Custom: 1.4,
};

/**
 * Configurable fabric estimation engine (returns meters).
 * Calculations internally normalize measurements to inches for standard tailor formulas.
 */
export function estimateFabricRequired(params: {
  outfitType: OutfitType;
  unit: MeasurementUnit;
  values: MeasurementsValues;
  flare: FlareOption;
  includeLining: boolean;
  includeCancan: boolean;
  blouseFabric: string;
  lehengaFabric: string;
  dupattaFabric: string;
}): FabricEstimateResult {
  const {
    outfitType,
    unit,
    values,
    flare,
    includeLining,
    includeCancan,
    blouseFabric,
    lehengaFabric,
    dupattaFabric,
  } = params;

  const toInch = (v: number) => (unit === "cm" ? v / CM_PER_INCH : v);

  const bustIn = Math.max(28, toInch(values.bust || 36));
  const blouseLenIn = Math.max(12, toInch(values.blouseLength || 15));
  const sleeveLenIn = Math.max(0, toInch(values.sleeveLength || 10));
  const lehengaLenIn = Math.max(30, toInch(values.lehengaLength || 42));
  const dupattaLenIn = Math.max(0, toInch(values.dupattaLength || 98));

  // Blouse formula (standard 44" fabric width)
  const rawBlouse = (blouseLenIn + sleeveLenIn + (bustIn > 38 ? 8 : 4)) / 39.37;
  const blouseMeters =
    outfitType === "Gown"
      ? 0
      : Math.max(0.85, Math.round(rawBlouse * 100) / 100);

  // Lehenga / Bottom formula scaled by kali/flare
  const flareFactor = FLARE_MULTIPLIER[flare] ?? 1.25;
  const baseLehenga = ((lehengaLenIn + 4) * 3.1 * flareFactor) / 39.37;
  const lehengaMeters =
    outfitType === "Saree Blouse"
      ? 0
      : Math.max(
          2.5,
          Math.round(
            (outfitType === "Bridal Lehenga" ? baseLehenga * 1.15 : baseLehenga) *
              100
          ) / 100
        );

  // Dupatta formula
  const dupattaMeters =
    outfitType === "Saree Blouse" || outfitType === "Gown"
      ? 0
      : Math.max(2.0, Math.round((dupattaLenIn / 39.37) * 100) / 100);

  // Lining (approx 85% of blouse + lehenga base length)
  const liningMeters = includeLining
    ? Math.round((blouseMeters + lehengaMeters * 0.72) * 100) / 100
    : 0;

  // Cancan netting for heavy flared silhouettes
  const cancanMeters =
    includeCancan &&
    (outfitType === "Bridal Lehenga" ||
      outfitType === "Lehenga Choli" ||
      outfitType === "Gown")
      ? Math.round((2.5 * flareFactor) * 100) / 100
      : 0;

  const items: FabricLineItem[] = [
    { part: "Blouse", fabricType: blouseFabric, meters: blouseMeters },
    { part: "Lehenga", fabricType: lehengaFabric, meters: lehengaMeters },
    { part: "Dupatta", fabricType: dupattaFabric, meters: dupattaMeters },
    {
      part: "Lining (Optional)",
      fabricType: includeLining ? "Santoon / Cotton Silk" : "Not selected",
      meters: liningMeters,
    },
    {
      part: "Cancan",
      fabricType: cancanMeters > 0 ? "Hard Bridal Net" : "Not selected",
      meters: cancanMeters,
    },
  ];

  const totalMeters =
    Math.round(items.reduce((sum, item) => sum + item.meters, 0) * 100) / 100;

  return { items, totalMeters };
}
