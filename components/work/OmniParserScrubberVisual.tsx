"use client";

import { useState } from "react";
import { MEDIA_ASSETS } from "@/data/media";
import { SafeMediaFrame } from "@/components/system/SafeMediaFrame";

type SampleKey = "invoice" | "field" | "ops";
type OutputFormat = "json" | "table";

interface FieldMapping {
  key: string;
  sourceLabel: string;
  sourceValue: string;
  outputValue: string;
  type: "string" | "iso_date" | "integer" | "enum" | "geo_point" | "time";
  handwritten?: boolean;
}

interface SampleRecord {
  label: string;
  docTitle: string;
  fields: FieldMapping[];
}

const SAMPLES: Record<SampleKey, SampleRecord> = {
  invoice: {
    label: "Invoice",
    docTitle: "Vendor Intake Sheet",
    fields: [
      { key: "supplier", sourceLabel: "Supplier", sourceValue: "Coastal Grid Supply Co.", outputValue: "Coastal Grid Supply Co.", type: "string" },
      { key: "reference_id", sourceLabel: "Ref #", sourceValue: "INV-2026-0412", outputValue: "INV-2026-0412", type: "string" },
      { key: "issue_date", sourceLabel: "Date", sourceValue: "14 Oct 2026", outputValue: "2026-10-14", type: "iso_date", handwritten: true },
      { key: "item", sourceLabel: "Item", sourceValue: "Telemetry Mounts", outputValue: "Telemetry Mounts", type: "string" },
      { key: "item_qty", sourceLabel: "Qty", sourceValue: "4× units", outputValue: "4", type: "integer" },
      { key: "dispatch_note", sourceLabel: "Note", sourceValue: "Verify unit seal pre-dispatch", outputValue: "verify_unit_seal", type: "string", handwritten: true },
      { key: "payment_terms", sourceLabel: "Terms", sourceValue: "Net 30 · Standard", outputValue: "NET_30", type: "enum" },
    ],
  },
  field: {
    label: "Field Log",
    docTitle: "Corridor Inspection Note",
    fields: [
      { key: "station_id", sourceLabel: "Station", sourceValue: "Sector 03 · Canal Marker", outputValue: "SECTOR-03", type: "string" },
      { key: "observer", sourceLabel: "Observer", sourceValue: "Site Team B", outputValue: "Site Team B", type: "string" },
      { key: "observation", sourceLabel: "Surface", sourceValue: "Hairline bank settlement", outputValue: "hairline_bank_settlement", type: "enum", handwritten: true },
      { key: "moisture_state", sourceLabel: "Moisture", sourceValue: "Damp post-release margin", outputValue: "damp_margin", type: "string" },
      { key: "follow_up", sourceLabel: "Action", sourceValue: "Flag next pass review", outputValue: "next_pass_review", type: "enum", handwritten: true },
      { key: "coordinates", sourceLabel: "Coord", sourceValue: "26.709° N, 68.120° E", outputValue: "26.709, 68.120", type: "geo_point" },
    ],
  },
  ops: {
    label: "Ops Note",
    docTitle: "Shift Handover Memo",
    fields: [
      { key: "pipeline", sourceLabel: "Queue", sourceValue: "Batch Export Pipeline", outputValue: "batch_export", type: "string" },
      { key: "shift_window", sourceLabel: "Window", sourceValue: "Night Shift · 02:00 PKT", outputValue: "02:00 PKT", type: "time" },
      { key: "exception_count", sourceLabel: "Blocker", sourceValue: "2 scanned pages rotated", outputValue: "2", type: "integer", handwritten: true },
      { key: "owner", sourceLabel: "Owner", sourceValue: "Data Ops Desk", outputValue: "Data Ops Desk", type: "string" },
      { key: "resolution", sourceLabel: "Next", sourceValue: "Re-queue after deskew", outputValue: "requeue_after_deskew", type: "enum", handwritten: true },
      { key: "target_format", sourceLabel: "Format", sourceValue: "JSON + Tabular CSV", outputValue: "json_csv", type: "enum" },
    ],
  },
};

interface OmniParserScrubberVisualProps {
  visualMode?: "screenshot" | "demo";
}

export function OmniParserScrubberVisual({
  visualMode,
}: OmniParserScrubberVisualProps) {
  const media = MEDIA_ASSETS.omniparser;
  const activeMode = visualMode ?? (media.available ? "screenshot" : "demo");

  const [sampleKey, setSampleKey] = useState<SampleKey>("invoice");
  const [format, setFormat] = useState<OutputFormat>("json");
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [shotState, setShotState] = useState<"loading" | "loaded" | "error">("loading");
  const sample = SAMPLES[sampleKey];

  const interactiveStage = (
    <div className="absolute inset-0 flex min-h-0 flex-col overflow-hidden bg-[var(--bg-canvas)]">
      {/* Demo-only compact sample & format selector */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5">
        <div className="flex items-center gap-1" role="group" aria-label="Sample input document">
          {(["invoice", "field", "ops"] as SampleKey[]).map((key) => {
            const active = sampleKey === key;
            return (
              <button
                key={key}
                type="button"
                suppressHydrationWarning
                onClick={() => {
                  setSampleKey(key);
                  setHoveredKey(null);
                }}
                aria-pressed={active}
                className={`px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {SAMPLES[key].label}
              </button>
            );
          })}
        </div>

        <div
          className="inline-flex border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-[2px]"
          role="group"
          aria-label="Output format"
        >
          {(["json", "table"] as OutputFormat[]).map((fmt) => {
            const active = format === fmt;
            return (
              <button
                key={fmt}
                type="button"
                suppressHydrationWarning
                onClick={() => setFormat(fmt)}
                aria-pressed={active}
                className={`px-2 py-0.5 text-[10.5px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {fmt.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 divide-y divide-[var(--border-hairline)] overflow-hidden lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {/* Left: Intake fields */}
        <div className="flex min-h-0 flex-col overflow-y-auto bg-[var(--bg-surface)]/35 lg:overflow-hidden">
          <div className="shrink-0 border-b border-[var(--border-hairline)] px-4 py-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            {sample.docTitle}
          </div>

          <div className="flex min-h-0 flex-1 flex-col divide-y divide-[var(--border-hairline)]">
            {sample.fields.map((field) => {
              const active = hoveredKey === field.key;
              return (
                <div
                  key={field.key}
                  onMouseEnter={() => setHoveredKey(field.key)}
                  onMouseLeave={() => setHoveredKey(null)}
                  className={`flex min-h-0 flex-1 items-center justify-between gap-3 px-4 py-1 text-[11.5px] transition-colors ${
                    active ? "bg-[var(--accent-soft)]" : ""
                  }`}
                >
                  <span className="shrink-0 text-[11px] text-[var(--ink-muted)]">
                    {field.sourceLabel}
                  </span>
                  <span
                    className={`text-right leading-[1.35] ${
                      field.handwritten
                        ? "font-serif text-[14px] italic text-[var(--accent)]"
                        : "text-[var(--ink-primary)]"
                    }`}
                  >
                    {field.sourceValue}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: JSON or Table output */}
        <div className="flex min-h-0 flex-col overflow-y-auto bg-[var(--bg-elevated)] lg:overflow-hidden">
          <div className="shrink-0 border-b border-[var(--border-hairline)] px-4 py-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            {format === "json" ? "JSON" : "Table"}
          </div>

          {format === "json" ? (
            <div className="flex min-h-0 flex-1 flex-col justify-center gap-0.5 py-2 font-mono text-[10.5px] leading-[1.38] tabular-mono">
              <div className="px-4 py-0.5 text-[var(--ink-muted)]">{"{"}</div>
              {sample.fields.map((field, idx) => {
                const active = hoveredKey === field.key;
                const isNum = field.type === "integer";
                return (
                  <div
                    key={field.key}
                    onMouseEnter={() => setHoveredKey(field.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    className={`flex gap-1.5 px-4 py-0.5 transition-colors ${
                      active ? "bg-[var(--accent-soft)]" : ""
                    }`}
                  >
                    <span className="pl-2 text-[var(--code-key)]">
                      &quot;{field.key}&quot;:
                    </span>
                    <span
                      className={`truncate ${
                        isNum ? "text-[var(--code-num)]" : "text-[var(--code-str)]"
                      }`}
                    >
                      {isNum ? field.outputValue : `"${field.outputValue}"`}
                      {idx < sample.fields.length - 1 ? "," : ""}
                    </span>
                  </div>
                );
              })}
              <div className="px-4 pt-0.5 text-[var(--ink-muted)]">{"}"}</div>
            </div>
          ) : (
            <div className="flex-1 overflow-hidden">
              <table className="w-full table-fixed text-left text-[10.5px] tabular-mono">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] text-[10px] text-[var(--ink-muted)]">
                    <th className="w-[34%] px-2.5 py-1.5 font-medium">Field</th>
                    <th className="w-[42%] px-2 py-1.5 font-medium">Value</th>
                    <th className="w-[24%] px-2.5 py-1.5 text-right font-medium">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {sample.fields.map((field) => {
                    const active = hoveredKey === field.key;
                    return (
                      <tr
                        key={field.key}
                        onMouseEnter={() => setHoveredKey(field.key)}
                        onMouseLeave={() => setHoveredKey(null)}
                        className={`transition-colors ${
                          active ? "bg-[var(--accent-soft)]" : ""
                        }`}
                      >
                        <td title={field.key} className="truncate px-2.5 py-1.5 text-[var(--code-key)]">
                          {field.key}
                        </td>
                        <td title={field.outputValue} className="truncate px-2 py-1.5 text-[var(--ink-primary)]">
                          {field.outputValue}
                        </td>
                        <td title={field.type} className="truncate px-2.5 py-1.5 text-right text-[var(--ink-muted)]">
                          {field.type}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      {activeMode === "screenshot" ? (
        <SafeMediaFrame
          poster={media.src}
          alt={media.alt}
          preferFallback={!media.available}
          priority="high"
          radarCalibrate={media.radarCalibrate}
          objectFit="cover"
          stageBgClass="bg-[var(--bg-canvas)]"
          objectPosition="top"
          hoverZoom
          onLoadStateChange={setShotState}
          lightboxMeta={{
            title: media.title,
            year: media.year,
            category: media.category,
            caption: media.caption,
          }}
          className="absolute inset-0 h-full w-full"
          fallback={interactiveStage}
        />
      ) : (
        interactiveStage
      )}

      {activeMode === "screenshot" && shotState === "error" && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 bg-black/70 px-2.5 py-1 text-[11px] text-[#EDEDEB]">
          Capture unavailable — showing demo
        </div>
      )}
    </div>
  );
}
