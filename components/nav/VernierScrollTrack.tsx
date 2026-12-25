"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  VERNIER_NAV_ITEMS,
  getSectionAnchorProgress,
  getSectionLabelForProgress,
} from "./navConfig";
import { useScrollProgressCallback } from "./useScrollMetrics";

const TICK_COUNT = 10;
const SNAP_THRESHOLD = 0.018; // ±1.8% section anchor snap

interface AnchorMark {
  id: string;
  label: string;
  progress: number;
}

interface VernierScrollTrackProps {
  expanded: boolean;
}

/**
 * Interactive 10-tick draggable vernier depth gauge along the inner right edge
 * of Island 2. Tracks scroll position via DOM refs (zero per-pixel React state)
 * and supports pointer capture dragging, gentle section snapping, and keyboard control.
 */
export function VernierScrollTrack({ expanded }: VernierScrollTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<HTMLSpanElement>(null);
  const tooltipTextRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [focused, setFocused] = useState(false);
  const [ariaPct, setAriaPct] = useState(0);
  const [anchors, setAnchors] = useState<AnchorMark[]>([]);

  // Compute major section anchor ticks from DOM
  useEffect(() => {
    const measure = () => {
      const marks: AnchorMark[] = VERNIER_NAV_ITEMS.map((item) => ({
        id: item.id,
        label: item.label.toUpperCase(),
        progress: getSectionAnchorProgress(item.id),
      }));
      setAnchors(marks);
    };

    measure();
    const raf = window.requestAnimationFrame(measure);
    window.addEventListener("resize", measure, { passive: true });
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    if (ro) ro.observe(document.documentElement);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, []);

  const syncVisuals = useCallback((progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    progressRef.current = clamped;

    if (needleRef.current) {
      needleRef.current.style.top = `${(clamped * 100).toFixed(2)}%`;
    }
    if (tooltipTextRef.current) {
      const pct = String(Math.round(clamped * 100)).padStart(2, "0");
      const section = getSectionLabelForProgress(clamped);
      tooltipTextRef.current.textContent = `${section} · ${pct}%`;
    }
    if (trackRef.current) {
      trackRef.current.setAttribute(
        "aria-valuenow",
        String(Math.round(clamped * 100))
      );
    }
  }, []);

  useScrollProgressCallback(syncVisuals);

  const scrubToClientY = useCallback(
    (clientY: number, snap: boolean) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      if (rect.height <= 0) return;

      let next = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      if (snap && anchors.length > 0) {
        for (const anchor of anchors) {
          if (Math.abs(next - anchor.progress) <= SNAP_THRESHOLD) {
            next = anchor.progress;
            break;
          }
        }
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      window.scrollTo({ top: next * maxScroll, behavior: "auto" });
      syncVisuals(next);
      setAriaPct(Math.round(next * 100));
    },
    [anchors, syncVisuals]
  );

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    scrubToClientY(event.clientY, true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    scrubToClientY(event.clientY, true);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.1 : 0.04;
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = Math.min(1, progressRef.current + step);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = Math.max(0, progressRef.current - step);
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = 1;
    }
    if (next === null) return;
    event.preventDefault();
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    window.scrollTo({ top: next * maxScroll, behavior: "smooth" });
    syncVisuals(next);
    setAriaPct(Math.round(next * 100));
  };

  const showTooltip = dragging || focused;

  return (
    <div
      className={`absolute top-3 bottom-3 z-20 flex w-[14px] items-stretch justify-center transition-all duration-200 ${
        expanded || dragging
          ? "pointer-events-auto right-1.5 opacity-100"
          : "pointer-events-none right-[3px] opacity-40"
      }`}
    >
      <div
        ref={trackRef}
        role="slider"
        tabIndex={expanded ? 0 : -1}
        aria-label="Page depth scrubber"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={ariaPct}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onFocus={() => {
          setFocused(true);
          setAriaPct(Math.round(progressRef.current * 100));
        }}
        onBlur={() => setFocused(false)}
        onKeyDown={handleKeyDown}
        className="group relative h-full w-full cursor-ns-resize touch-none select-none rounded-full focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        {/* Subtle vertical spine */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[var(--border-hairline)]"
        />

        {/* 10 fine vernier ticks */}
        {Array.from({ length: TICK_COUNT + 1 }).map((_, idx) => {
          const pct = (idx / TICK_COUNT) * 100;
          const isMajor = idx === 0 || idx === 5 || idx === TICK_COUNT;
          return (
            <span
              key={idx}
              aria-hidden="true"
              style={{ top: `${pct}%` }}
              className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--border-strong)] ${
                isMajor ? "h-px w-[7px] opacity-80" : "h-px w-[4px] opacity-45"
              }`}
            />
          );
        })}

        {/* Section anchor registration ticks */}
        {anchors.map((anchor) => (
          <span
            key={anchor.id}
            aria-hidden="true"
            style={{ top: `${(anchor.progress * 100).toFixed(2)}%` }}
            className="absolute left-1/2 h-[2px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--ink-muted)]/55"
          />
        ))}

        {/* Live --accent diamond indicator */}
        <span
          ref={needleRef}
          aria-hidden="true"
          style={{ top: "0%" }}
          className={`absolute left-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px] border border-[var(--bg-canvas)] bg-[var(--accent)] shadow-[0_0_0_1px_var(--accent)] transition-transform duration-150 ${
            dragging ? "scale-125" : "group-hover:scale-115"
          }`}
        />

        {/* Live section + percentage tooltip during drag or focus */}
        <AnimatePresence>
          {showTooltip && (
            <m.div
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -4 }}
              transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="vernier-island pointer-events-none absolute top-1/2 left-full ml-3.5 -translate-y-1/2 whitespace-nowrap rounded-[8px] px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[var(--ink-primary)] tabular-mono"
            >
              <span ref={tooltipTextRef}>OVERVIEW · 00%</span>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
