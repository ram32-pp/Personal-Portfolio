"use client";

import { useState } from "react";
import { MEDIA_ASSETS } from "@/data/media";
import { SafeMediaFrame } from "@/components/system/SafeMediaFrame";

type ModelKey = "international" | "commercial";

interface ComputedRow {
  code: string;
  label: string;
  prior: string;
  current: string;
  subtotal?: boolean;
}

const INTERNATIONAL_INPUTS = {
  revenue: { prior: 1_200_000, current: 1_380_000 },
  costOfSales: { prior: 780_000, current: 870_000 },
  operatingExpenses: { prior: 210_000, current: 240_000 },
} as const;

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function buildInternationalRows(): ComputedRow[] {
  const grossProfitPrior =
    INTERNATIONAL_INPUTS.revenue.prior - INTERNATIONAL_INPUTS.costOfSales.prior;
  const grossProfitCurrent =
    INTERNATIONAL_INPUTS.revenue.current -
    INTERNATIONAL_INPUTS.costOfSales.current;
  const operatingIncomePrior =
    grossProfitPrior - INTERNATIONAL_INPUTS.operatingExpenses.prior;
  const operatingIncomeCurrent =
    grossProfitCurrent - INTERNATIONAL_INPUTS.operatingExpenses.current;

  return [
    {
      code: "IS-01",
      label: "Revenue",
      prior: usdFormatter.format(INTERNATIONAL_INPUTS.revenue.prior),
      current: usdFormatter.format(INTERNATIONAL_INPUTS.revenue.current),
    },
    {
      code: "IS-02",
      label: "Cost of sales",
      prior: usdFormatter.format(INTERNATIONAL_INPUTS.costOfSales.prior),
      current: usdFormatter.format(INTERNATIONAL_INPUTS.costOfSales.current),
    },
    {
      code: "IS-03",
      label: "Gross profit",
      prior: usdFormatter.format(grossProfitPrior),
      current: usdFormatter.format(grossProfitCurrent),
      subtotal: true,
    },
    {
      code: "IS-04",
      label: "Operating expenses",
      prior: usdFormatter.format(INTERNATIONAL_INPUTS.operatingExpenses.prior),
      current: usdFormatter.format(
        INTERNATIONAL_INPUTS.operatingExpenses.current
      ),
    },
    {
      code: "IS-05",
      label: "Operating income",
      prior: usdFormatter.format(operatingIncomePrior),
      current: usdFormatter.format(operatingIncomeCurrent),
      subtotal: true,
    },
  ];
}

const INTERNATIONAL_ROWS = buildInternationalRows();

const COMMERCIAL_ROWS: ComputedRow[] = [
  { code: "PK-IS-01", label: "Net turnover", prior: "PKR · Source PDF", current: "PKR · Source PDF" },
  { code: "PK-IS-02", label: "Direct cost of goods", prior: "PKR · Source PDF", current: "PKR · Source PDF" },
  { code: "PK-IS-03", label: "Gross profit", prior: "PKR · Formula", current: "PKR · Formula", subtotal: true },
  { code: "PK-IS-04", label: "Admin & distribution", prior: "PKR · Source PDF", current: "PKR · Source PDF" },
  { code: "PK-IS-05", label: "Profit before tax", prior: "PKR · Formula", current: "PKR · Formula", subtotal: true },
];

const MODELS: Record<
  ModelKey,
  { id: ModelKey; label: string; currency: string; caption: string; rows: ComputedRow[] }
> = {
  international: {
    id: "international",
    label: "International model",
    currency: "USD",
    caption: "Illustrative sample. Fictional figures.",
    rows: INTERNATIONAL_ROWS,
  },
  commercial: {
    id: "commercial",
    label: "Commercial model",
    currency: "PKR schema",
    caption: "Commercial template mapping (no fictional PKR values added).",
    rows: COMMERCIAL_ROWS,
  },
};

interface ZeroVarianceVisualProps {
  viewMode?: "screenshot" | "schema";
}

export function ZeroVarianceVisual({ viewMode }: ZeroVarianceVisualProps) {
  const media = MEDIA_ASSETS.zero_variance_fin;
  const [localView, setLocalView] = useState<"schema" | "screenshot">(
    viewMode ?? (media.available ? "screenshot" : "schema")
  );
  const activeMode = viewMode ?? localView;
  const [selected, setSelected] = useState<ModelKey>("international");
  const [shotState, setShotState] = useState<"loading" | "loaded" | "error">("loading");
  const spec = MODELS[selected];

  const topBar = (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5">
      <div className="flex flex-wrap items-center gap-2">
        {activeMode === "schema" && (
          <div
            className="inline-flex border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-[2px]"
            role="tablist"
            aria-label="Switch workbook model"
          >
            {(["international", "commercial"] as ModelKey[]).map((key) => {
              const active = selected === key;
              return (
                <button
                  key={key}
                  type="button"
                  suppressHydrationWarning
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(key)}
                  className={`px-3 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? "bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {MODELS[key].label}
                </button>
              );
            })}
          </div>
        )}

        <div
          className="inline-flex border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-[2px]"
          role="group"
          aria-label="Workbook or screenshot view"
        >
          {(
            [
              { id: "schema", label: "Workbook" },
              { id: "screenshot", label: "Screenshot" },
            ] as const
          ).map((item) => {
            const active = activeMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                suppressHydrationWarning
                aria-pressed={active}
                onClick={() => setLocalView(item.id)}
                className={`px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <span className="text-[11px] font-medium text-[var(--accent)] tabular-mono">
        {activeMode === "schema" ? spec.currency : "Runner output"}
      </span>
    </div>
  );

  const schemaTable = (
    <div className="flex flex-col bg-[var(--bg-canvas)]">
      {/* Model switcher rendered at topBar above */}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-[12px] tabular-mono">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] text-[10.5px] text-[var(--ink-muted)]">
              <th className="px-5 py-3 font-medium">Line item</th>
              <th className="w-[180px] px-4 py-3 text-right font-medium">Prior period</th>
              <th className="w-[180px] px-5 py-3 text-right font-medium">Current period</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {spec.rows.map((row) => (
              <tr
                key={row.code}
                className={
                  row.subtotal
                    ? "bg-[var(--bg-surface)]/55 font-medium text-[var(--ink-primary)]"
                    : "text-[var(--ink-secondary)]"
                }
              >
                <td className="px-5 py-3 font-sans text-[14px] text-[var(--ink-primary)]">
                  {row.label}
                </td>
                <td className="px-4 py-3 text-right text-[12.5px] text-[var(--ink-secondary)]">
                  {row.prior}
                </td>
                <td className="px-5 py-3 text-right text-[12.5px] text-[var(--ink-primary)]">
                  {row.current}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 px-5 py-2.5 text-[11.5px] text-[var(--ink-muted)]">
        {spec.caption}
      </div>
    </div>
  );

  return (
    <div className="relative flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      {topBar}
      {activeMode === "screenshot" ? (
        <SafeMediaFrame
          poster={media.src}
          alt={media.alt}
          preferFallback={!media.available}
          priority="high"
          radarCalibrate={false}
          objectFit="contain"
          stageBgClass="bg-[#0B0D10]"
          objectPosition="center"
          hoverZoom
          onLoadStateChange={setShotState}
          lightboxMeta={{
            title: media.title,
            year: media.year,
            category: media.category,
            caption: media.caption,
          }}
          className="aspect-[16/10] w-full"
          fallback={schemaTable}
        />
      ) : (
        schemaTable
      )}

      {activeMode === "screenshot" && shotState === "error" && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 bg-black/75 px-2.5 py-1 text-[11px] text-[#EDEDEB]">
          Preview image missing — add /public/media/zero-variance-fin/Screenshot 2026-10-18 194705.png
        </div>
      )}
    </div>
  );
}
