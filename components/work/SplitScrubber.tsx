"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SplitScrubberProps {
  leftLayer: ReactNode;
  rightLayer: ReactNode;
  leftTag: string;
  rightTag: string;
  ariaLabel: string;
  initialPosition?: number;
  aspectClass?: string;
}

/**
 * Reusable Before/After comparison scrubber using pointer capture,
 * touch-action: none, track click-to-jump, and keyboard slider controls.
 * Unified single-pill handle with crisp chevrons.
 */
export function SplitScrubber({
  leftLayer,
  rightLayer,
  leftTag,
  rightTag,
  ariaLabel,
  initialPosition = 50,
  aspectClass = "aspect-[16/9]",
}: SplitScrubberProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initialPosition);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer already released
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      data-cursor="DRAG"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative w-full cursor-ew-resize select-none overflow-hidden bg-[var(--bg-surface)] touch-none ${aspectClass}`}
    >
      {/* Left base layer */}
      <div className="absolute inset-0">{leftLayer}</div>

      {/* Right clipped layer */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      >
        {rightLayer}
      </div>

      {/* Subtle corner labels */}
      <div className="pointer-events-none absolute top-3 left-3 z-20 border border-[var(--border-strong)] bg-[var(--bg-elevated)]/92 px-2 py-0.5 text-[10px] font-medium tracking-[0.09em] text-[var(--ink-primary)] uppercase tabular-mono backdrop-blur-sm">
        {leftTag}
      </div>
      <div className="pointer-events-none absolute top-3 right-3 z-20 border border-[var(--border-strong)] bg-[var(--bg-elevated)]/92 px-2 py-0.5 text-[10px] font-medium tracking-[0.09em] text-[var(--ink-primary)] uppercase tabular-mono backdrop-blur-sm">
        {rightTag}
      </div>

      {/* Single razor vertical rule + unified crisp pill handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 z-30 w-px bg-[var(--accent)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-[34px] w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-sm ring-1 ring-[var(--accent)]/35">
          <ChevronLeft size={12} strokeWidth={1.75} className="-mr-0.5" />
          <ChevronRight size={12} strokeWidth={1.75} className="-ml-0.5" />
        </div>
      </div>
    </div>
  );
}
