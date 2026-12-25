"use client";

import { useCallback, useRef } from "react";
import Link from "next/link";
import { SITE_PROFILE } from "@/data/profile";
import { useScrollProgressCallback } from "./useScrollMetrics";

const RING_RADIUS = 21;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Subtle 4px corner registration ticks visible strictly in Radar mode.
 */
export function RadarCornerTicks() {
  return (
    <>
      <span
        aria-hidden="true"
        className="vernier-radar-corner pointer-events-none absolute top-1 left-1 h-1 w-1 border-t border-l border-[var(--signal)]"
      />
      <span
        aria-hidden="true"
        className="vernier-radar-corner pointer-events-none absolute top-1 right-1 h-1 w-1 border-t border-r border-[var(--signal)]"
      />
      <span
        aria-hidden="true"
        className="vernier-radar-corner pointer-events-none absolute right-1 bottom-1 h-1 w-1 border-r border-b border-[var(--signal)]"
      />
      <span
        aria-hidden="true"
        className="vernier-radar-corner pointer-events-none absolute bottom-1 left-1 h-1 w-1 border-b border-l border-[var(--signal)]"
      />
    </>
  );
}

interface IdentityOrbIslandProps {
  expanded: boolean;
  onNavigateTop: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  /** Compact mode for inside mobile floating drawer (no expand transition width) */
  inMobileDrawer?: boolean;
}

/**
 * Island 1: RM monogram inside a live SVG orbital scroll-progress ring (r=21).
 * Ring arc, orbiting satellite dot, and percentage readout update purely via DOM refs
 * inside rAF — zero React re-renders per scroll pixel.
 */
export function IdentityOrbIsland({
  expanded,
  onNavigateTop,
  inMobileDrawer = false,
}: IdentityOrbIslandProps) {
  const arcRef = useRef<SVGCircleElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  const handleProgress = useCallback((progress: number) => {
    if (arcRef.current) {
      arcRef.current.style.strokeDashoffset = String(
        RING_CIRCUMFERENCE * (1 - progress)
      );
    }
    if (dotRef.current) {
      const angle = (progress * 360 - 90) * (Math.PI / 180);
      const cx = 24 + RING_RADIUS * Math.cos(angle);
      const cy = 24 + RING_RADIUS * Math.sin(angle);
      dotRef.current.setAttribute("cx", cx.toFixed(2));
      dotRef.current.setAttribute("cy", cy.toFixed(2));
    }
    if (pctRef.current) {
      pctRef.current.textContent = `${String(Math.round(progress * 100)).padStart(2, "0")}%`;
    }
  }, []);

  useScrollProgressCallback(handleProgress);

  return (
    <Link
      href="/#overview"
      onClick={onNavigateTop}
      data-nav-island="identity"
      aria-label={`${SITE_PROFILE.publicName} — scroll to top`}
      className={
        inMobileDrawer
          ? "group flex items-center gap-3 rounded-[10px] px-1 py-1 text-[var(--ink-primary)] transition-opacity hover:opacity-85"
          : `vernier-island group relative flex h-[56px] items-center overflow-hidden rounded-[14px] text-[var(--ink-primary)] ${
              expanded ? "w-[204px] px-1.5" : "w-[56px] px-[3px]"
            }`
      }
    >
      {!inMobileDrawer && <RadarCornerTicks />}

      {/* Live SVG Orbital Scroll Ring (48x48 viewBox centered inside 56x56 capsule) */}
      <span className="relative inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          width={48}
          height={48}
          className="block h-[48px] w-[48px]"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={RING_RADIUS}
            fill="none"
            stroke="var(--border-hairline)"
            strokeWidth="1.5"
          />
          <circle
            ref={arcRef}
            cx="24"
            cy="24"
            r={RING_RADIUS}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={RING_CIRCUMFERENCE}
            transform="rotate(-90 24 24)"
          />
          <circle
            ref={dotRef}
            cx="24"
            cy="3"
            r="1.9"
            fill="var(--accent)"
          />
        </svg>
        <span className="absolute text-[12px] font-semibold tracking-[0.06em] text-[var(--ink-primary)]">
          RM
        </span>
      </span>

      {/* Wordmark + live scroll percentage */}
      <span
        className={`flex min-w-0 flex-col justify-center overflow-hidden whitespace-nowrap transition-opacity duration-200 ${
          inMobileDrawer || expanded
            ? "ml-1.5 opacity-100"
            : "pointer-events-none ml-0 opacity-0"
        }`}
      >
        <span className="truncate text-[12.5px] font-medium leading-[1.2] tracking-[-0.01em] text-[var(--ink-primary)]">
          {SITE_PROFILE.publicName}
        </span>
        <span
          ref={pctRef}
          className="mt-0.5 text-[10px] leading-none tracking-[0.06em] text-[var(--ink-muted)] tabular-mono"
        >
          00%
        </span>
      </span>
    </Link>
  );
}
