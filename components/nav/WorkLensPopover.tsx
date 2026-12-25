"use client";

import { AnimatePresence, m } from "motion/react";
import type { LensCategory } from "@/types/portfolio";
import { WORK_LENS_OPTIONS } from "./navConfig";

interface WorkLensPopoverProps {
  open: boolean;
  activeLens: LensCategory;
  onSelect: (lens: LensCategory) => void;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
}

/**
 * Detached floating mini-capsule anchored to the right of the Work row.
 * Connected visually by a delicate hairline registration tick.
 */
export function WorkLensPopover({
  open,
  activeLens,
  onSelect,
  onPointerEnter,
  onPointerLeave,
}: WorkLensPopoverProps) {
  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="menu"
          aria-label="Filter Work categories"
          data-nav-island="work-popover"
          initial={{ opacity: 0, x: -6, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -4, scale: 0.97 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          onPointerEnter={onPointerEnter}
          onPointerLeave={onPointerLeave}
          className="vernier-island absolute top-0 left-full z-[45] ml-3 flex w-[168px] flex-col gap-0.5 rounded-[12px] p-1.5"
        >
          {/* Hairline connector tick bridging back to Island 2 */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[18px] -left-3 h-px w-3 bg-[var(--border-strong)] opacity-60"
          />

          {WORK_LENS_OPTIONS.map((opt) => {
            const selected = activeLens === opt.lens;
            return (
              <button
                key={opt.lens}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                suppressHydrationWarning
                onClick={() => onSelect(opt.lens)}
                className={`flex w-full items-center justify-between rounded-[8px] px-2.5 py-2 text-left text-[12px] whitespace-nowrap transition-colors ${
                  selected
                    ? "bg-[var(--accent-soft)] font-medium text-[var(--ink-primary)]"
                    : "font-normal text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]/80 hover:text-[var(--ink-primary)]"
                }`}
              >
                <span>{opt.label}</span>
                <span
                  aria-hidden="true"
                  className={`h-[5px] w-[5px] shrink-0 rounded-full transition-opacity ${
                    selected
                      ? "bg-[var(--accent)] opacity-100"
                      : "bg-[var(--ink-muted)] opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </m.div>
      )}
    </AnimatePresence>
  );
}
