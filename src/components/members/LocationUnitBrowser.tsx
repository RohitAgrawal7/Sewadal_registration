"use client";

import Link from "next/link";
import type { Unit } from "@/lib/enums";
import {
  ALL_UNITS,
  UNIT_COLORS,
  unitChipStyle,
  unitLabel,
  unitParts,
} from "@/lib/unit-colors";
import { orgSettings } from "@/lib/org-settings";
import { cn } from "@/lib/utils";

export function LocationBanner({
  memberCount,
  href,
}: {
  memberCount: number;
  href?: string;
}) {
  const body = (
    <>
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-800/80">
        Location
      </p>
      <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">
        {orgSettings.locationName}
      </h2>
      <p className="mt-1 text-sm font-semibold text-slate-800">
        {ALL_UNITS.length} units
      </p>
      <p className="mt-0.5 text-sm text-slate-600">
        {memberCount} members
      </p>
      {href && (
        <p className="mt-3 text-sm font-semibold text-amber-800">
          Open location →
        </p>
      )}
    </>
  );

  const className =
    "block rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-amber-50 px-4 py-4 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_10px_28px_rgba(37,99,235,0.1)] sm:px-5";

  if (href) {
    return (
      <Link href={href} className={`${className} transition hover:border-sky-300 hover:shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_14px_32px_rgba(37,99,235,0.14)]`}>
        {body}
      </Link>
    );
  }

  return <div className={className}>{body}</div>;
}

export function LocationBreadcrumb({
  unit,
  onBack,
  backHref,
}: {
  unit: Unit | string;
  onBack?: () => void;
  backHref?: string;
}) {
  const backClass =
    "font-medium text-slate-600 underline-offset-2 hover:text-slate-900 hover:underline";

  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-sm">
      {backHref ? (
        <Link href={backHref} className={backClass}>
          {orgSettings.locationName}
        </Link>
      ) : (
        <button type="button" onClick={onBack} className={backClass}>
          {orgSettings.locationName}
        </button>
      )}
      <span className="text-slate-300">/</span>
      <span className="font-semibold text-slate-900">
        {unitLabel(String(unit))}
      </span>
    </nav>
  );
}

export function UnitPickGrid({
  counts,
  onSelect,
  hrefs,
}: {
  counts: Partial<Record<Unit, number>>;
  onSelect?: (unit: Unit) => void;
  hrefs?: Partial<Record<Unit, string>>;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {ALL_UNITS.map((unit) => {
        const colors = UNIT_COLORS[unit];
        const count = counts[unit] ?? 0;
        const href = hrefs?.[unit];
        const parts = unitParts(unit);
        const className = cn(
          "group relative overflow-hidden rounded-2xl border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
          colors.border
        );
        const inner = (
          <>
            <div className={cn("absolute inset-x-0 top-0 h-1", colors.bg)} />
            <div className="flex items-start justify-between gap-3">
              <h3 className={cn("min-w-0 text-base font-bold leading-snug", colors.text)}>
                <span className="block text-[11px] font-bold tracking-wide opacity-80">
                  {parts.code}
                </span>
                <span className="block break-words">{parts.name}</span>
              </h3>
              <span
                className={cn(
                  "inline-flex min-w-[2rem] items-center justify-center rounded-full px-2 py-0.5 text-sm font-bold text-white tabular-nums",
                  colors.bg
                )}
              >
                {count}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {count === 1 ? "1 member" : `${count} members`}
            </p>
            <p
              className={cn(
                "mt-3 text-sm font-semibold underline-offset-2 group-hover:underline",
                colors.text
              )}
            >
              View members →
            </p>
          </>
        );

        if (href) {
          return (
            <Link key={unit} href={href} className={className}>
              {inner}
            </Link>
          );
        }

        return (
          <button
            key={unit}
            type="button"
            onClick={() => onSelect?.(unit)}
            className={className}
          >
            {inner}
          </button>
        );
      })}
    </div>
  );
}

export function UnitSelectGrid({
  value,
  onChange,
  includeAll = false,
  disabled = false,
}: {
  value: string;
  onChange: (unit: string) => void;
  includeAll?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {includeAll && (
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange("all")}
          className={cn(
            "flex min-h-[3.25rem] flex-col items-start justify-center rounded-xl border-2 px-3 py-2 text-left transition",
            value === "all"
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50",
            disabled && "cursor-default opacity-80"
          )}
        >
          <span className="text-[11px] font-bold uppercase tracking-wide opacity-80">
            Filter
          </span>
          <span className="text-sm font-semibold leading-snug">All units</span>
        </button>
      )}
      {ALL_UNITS.map((unit) => {
        const selected = value === unit;
        const parts = unitParts(unit);
        return (
          <button
            key={unit}
            type="button"
            disabled={disabled}
            onClick={() => onChange(unit)}
            style={unitChipStyle(unit, selected)}
            className={cn(
              "flex min-h-[3.25rem] flex-col items-start justify-center rounded-xl border-2 px-3 py-2 text-left transition",
              disabled && "cursor-default opacity-80"
            )}
          >
            <span className="text-[11px] font-bold tracking-wide opacity-80">
              {parts.code}
            </span>
            <span className="text-sm font-semibold leading-snug break-words">
              {parts.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
