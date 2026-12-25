"use client";

import { m } from "motion/react";
import type { LensCategory } from "@/types/portfolio";
import { useSpectrum } from "@/components/system/SpectrumProvider";

const LENS_OPTIONS: { id: LensCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-systems", label: "AI and systems" },
  { id: "commercial-web", label: "Business websites" },
];

export function LensSwitcher() {
  const { activeLens, setActiveLens } = useSpectrum();

  return (
    <div
      role="tablist"
      aria-label="Filter selected work by category"
      className="inline-flex flex-wrap items-center gap-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-[3px]"
    >
      {LENS_OPTIONS.map((option) => {
        const active = activeLens === option.id;
        return (
          <button
            key={option.id}
            role="tab"
            type="button"
            suppressHydrationWarning
            aria-selected={active}
            onClick={() => setActiveLens(option.id)}
            className={`relative z-10 inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
              active
                ? "text-[var(--ink-primary)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            }`}
          >
            {active && (
              <m.span
                layoutId="lens-active"
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
              />
            )}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
