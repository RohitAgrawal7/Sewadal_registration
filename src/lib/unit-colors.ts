import { UNIT_CATALOG, type Unit } from "@/lib/enums";

export type UnitTone = {
  bg: string;
  text: string;
  border: string;
  soft: string;
  pill: string;
  selected: string;
};

export type UnitSwatch = {
  fill: string;
  text: string;
  border: string;
  solid: string;
};

const TONES: Array<{ tone: UnitTone; swatch: UnitSwatch }> = [
  { tone: { bg: "bg-blue-600", text: "text-blue-800", border: "border-blue-300", soft: "bg-blue-100", pill: "bg-blue-100 text-blue-800 border-blue-300", selected: "bg-blue-600 text-white border-blue-700" }, swatch: { fill: "#dbeafe", text: "#1e3a8a", border: "#2563eb", solid: "#2563eb" } },
  { tone: { bg: "bg-green-600", text: "text-green-800", border: "border-green-300", soft: "bg-green-100", pill: "bg-green-100 text-green-800 border-green-300", selected: "bg-green-600 text-white border-green-700" }, swatch: { fill: "#dcfce7", text: "#14532d", border: "#16a34a", solid: "#16a34a" } },
  { tone: { bg: "bg-purple-600", text: "text-purple-800", border: "border-purple-300", soft: "bg-purple-100", pill: "bg-purple-100 text-purple-800 border-purple-300", selected: "bg-purple-600 text-white border-purple-700" }, swatch: { fill: "#f3e8ff", text: "#6b21a8", border: "#9333ea", solid: "#9333ea" } },
  { tone: { bg: "bg-orange-600", text: "text-orange-800", border: "border-orange-300", soft: "bg-orange-100", pill: "bg-orange-100 text-orange-800 border-orange-300", selected: "bg-orange-600 text-white border-orange-700" }, swatch: { fill: "#ffedd5", text: "#9a3412", border: "#ea580c", solid: "#ea580c" } },
  { tone: { bg: "bg-rose-600", text: "text-rose-800", border: "border-rose-300", soft: "bg-rose-100", pill: "bg-rose-100 text-rose-800 border-rose-300", selected: "bg-rose-600 text-white border-rose-700" }, swatch: { fill: "#ffe4e6", text: "#9f1239", border: "#e11d48", solid: "#e11d48" } },
  { tone: { bg: "bg-teal-600", text: "text-teal-800", border: "border-teal-300", soft: "bg-teal-100", pill: "bg-teal-100 text-teal-800 border-teal-300", selected: "bg-teal-600 text-white border-teal-700" }, swatch: { fill: "#ccfbf1", text: "#115e59", border: "#0d9488", solid: "#0d9488" } },
  { tone: { bg: "bg-indigo-600", text: "text-indigo-800", border: "border-indigo-300", soft: "bg-indigo-100", pill: "bg-indigo-100 text-indigo-800 border-indigo-300", selected: "bg-indigo-600 text-white border-indigo-700" }, swatch: { fill: "#e0e7ff", text: "#312e81", border: "#4f46e5", solid: "#4f46e5" } },
  { tone: { bg: "bg-amber-600", text: "text-amber-900", border: "border-amber-300", soft: "bg-amber-100", pill: "bg-amber-100 text-amber-900 border-amber-300", selected: "bg-amber-600 text-white border-amber-700" }, swatch: { fill: "#fef3c7", text: "#78350f", border: "#d97706", solid: "#d97706" } },
  { tone: { bg: "bg-cyan-600", text: "text-cyan-900", border: "border-cyan-300", soft: "bg-cyan-100", pill: "bg-cyan-100 text-cyan-900 border-cyan-300", selected: "bg-cyan-600 text-white border-cyan-700" }, swatch: { fill: "#cffafe", text: "#164e63", border: "#0891b2", solid: "#0891b2" } },
  { tone: { bg: "bg-fuchsia-600", text: "text-fuchsia-800", border: "border-fuchsia-300", soft: "bg-fuchsia-100", pill: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300", selected: "bg-fuchsia-600 text-white border-fuchsia-700" }, swatch: { fill: "#fae8ff", text: "#86198f", border: "#c026d3", solid: "#c026d3" } },
  { tone: { bg: "bg-lime-600", text: "text-lime-900", border: "border-lime-300", soft: "bg-lime-100", pill: "bg-lime-100 text-lime-900 border-lime-300", selected: "bg-lime-600 text-white border-lime-700" }, swatch: { fill: "#ecfccb", text: "#365314", border: "#65a30d", solid: "#65a30d" } },
  { tone: { bg: "bg-sky-600", text: "text-sky-900", border: "border-sky-300", soft: "bg-sky-100", pill: "bg-sky-100 text-sky-900 border-sky-300", selected: "bg-sky-600 text-white border-sky-700" }, swatch: { fill: "#e0f2fe", text: "#0c4a6e", border: "#0284c7", solid: "#0284c7" } },
  { tone: { bg: "bg-red-600", text: "text-red-800", border: "border-red-300", soft: "bg-red-100", pill: "bg-red-100 text-red-800 border-red-300", selected: "bg-red-600 text-white border-red-700" }, swatch: { fill: "#fee2e2", text: "#991b1b", border: "#dc2626", solid: "#dc2626" } },
  { tone: { bg: "bg-emerald-600", text: "text-emerald-900", border: "border-emerald-300", soft: "bg-emerald-100", pill: "bg-emerald-100 text-emerald-900 border-emerald-300", selected: "bg-emerald-600 text-white border-emerald-700" }, swatch: { fill: "#d1fae5", text: "#064e3b", border: "#059669", solid: "#059669" } },
  { tone: { bg: "bg-violet-600", text: "text-violet-800", border: "border-violet-300", soft: "bg-violet-100", pill: "bg-violet-100 text-violet-800 border-violet-300", selected: "bg-violet-600 text-white border-violet-700" }, swatch: { fill: "#ede9fe", text: "#5b21b6", border: "#7c3aed", solid: "#7c3aed" } },
  { tone: { bg: "bg-yellow-500", text: "text-yellow-900", border: "border-yellow-300", soft: "bg-yellow-100", pill: "bg-yellow-100 text-yellow-900 border-yellow-300", selected: "bg-yellow-500 text-yellow-950 border-yellow-600" }, swatch: { fill: "#fef9c3", text: "#713f12", border: "#ca8a04", solid: "#ca8a04" } },
  { tone: { bg: "bg-pink-600", text: "text-pink-800", border: "border-pink-300", soft: "bg-pink-100", pill: "bg-pink-100 text-pink-800 border-pink-300", selected: "bg-pink-600 text-white border-pink-700" }, swatch: { fill: "#fce7f3", text: "#9d174d", border: "#db2777", solid: "#db2777" } },
  { tone: { bg: "bg-slate-600", text: "text-slate-800", border: "border-slate-300", soft: "bg-slate-100", pill: "bg-slate-100 text-slate-800 border-slate-300", selected: "bg-slate-700 text-white border-slate-800" }, swatch: { fill: "#f1f5f9", text: "#1e293b", border: "#475569", solid: "#475569" } },
  { tone: { bg: "bg-blue-800", text: "text-blue-900", border: "border-blue-400", soft: "bg-blue-50", pill: "bg-blue-50 text-blue-900 border-blue-400", selected: "bg-blue-800 text-white border-blue-900" }, swatch: { fill: "#eff6ff", text: "#1e3a8a", border: "#1d4ed8", solid: "#1e40af" } },
  { tone: { bg: "bg-orange-800", text: "text-orange-900", border: "border-orange-400", soft: "bg-orange-50", pill: "bg-orange-50 text-orange-900 border-orange-400", selected: "bg-orange-800 text-white border-orange-900" }, swatch: { fill: "#fff7ed", text: "#7c2d12", border: "#c2410c", solid: "#9a3412" } },
  { tone: { bg: "bg-teal-800", text: "text-teal-900", border: "border-teal-400", soft: "bg-teal-50", pill: "bg-teal-50 text-teal-900 border-teal-400", selected: "bg-teal-800 text-white border-teal-900" }, swatch: { fill: "#f0fdfa", text: "#134e4a", border: "#0f766e", solid: "#115e59" } },
  { tone: { bg: "bg-purple-800", text: "text-purple-900", border: "border-purple-400", soft: "bg-purple-50", pill: "bg-purple-50 text-purple-900 border-purple-400", selected: "bg-purple-800 text-white border-purple-900" }, swatch: { fill: "#faf5ff", text: "#581c87", border: "#7e22ce", solid: "#6b21a8" } },
];

export const FALLBACK_SWATCH: UnitSwatch = {
  fill: "#f8fafc",
  text: "#334155",
  border: "#cbd5e1",
  solid: "#64748b",
};

export const ALL_UNITS: Unit[] = UNIT_CATALOG.map((unit) => unit.id);
export const DEFAULT_UNIT: Unit = ALL_UNITS[0];

export const UNIT_LABELS: Record<Unit, string> = Object.fromEntries(
  UNIT_CATALOG.map((unit) => [unit.id, `${unit.code}-${unit.name}`])
) as Record<Unit, string>;

export const UNIT_COLORS: Record<Unit, UnitTone> = Object.fromEntries(
  UNIT_CATALOG.map((unit, index) => [unit.id, TONES[index].tone])
) as Record<Unit, UnitTone>;

export const UNIT_SWATCH: Record<Unit, UnitSwatch> = Object.fromEntries(
  UNIT_CATALOG.map((unit, index) => [unit.id, TONES[index].swatch])
) as Record<Unit, UnitSwatch>;

const CATALOG_BY_ID = Object.fromEntries(
  UNIT_CATALOG.map((unit) => [unit.id, unit])
) as Record<Unit, (typeof UNIT_CATALOG)[number]>;

export function unitLabel(unit: string) {
  return UNIT_LABELS[unit as Unit] ?? unit;
}

export function unitParts(unit: string) {
  const meta = CATALOG_BY_ID[unit as Unit];
  if (!meta) return { code: "", name: unit, label: unit };
  return {
    code: meta.code,
    name: meta.name,
    label: `${meta.code}-${meta.name}`,
  };
}

export function emptyUnitCounts(): Record<Unit, number> {
  const counts = {} as Record<Unit, number>;
  for (const unit of ALL_UNITS) counts[unit] = 0;
  return counts;
}

export function unitChipStyle(unit: Unit, selected = false) {
  const c = UNIT_SWATCH[unit] ?? FALLBACK_SWATCH;
  if (selected) {
    return {
      backgroundColor: c.solid,
      color: "#ffffff",
      borderColor: c.solid,
    };
  }
  return {
    backgroundColor: c.fill,
    color: c.text,
    borderColor: c.border,
  };
}
