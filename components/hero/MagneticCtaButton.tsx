"use client";

import { useRef } from "react";
import Link from "next/link";
import { m, useMotionValue, useSpring } from "motion/react";
import { ArrowDownRight } from "lucide-react";

/**
 * Primary hero CTA button with subtle ±4px magnetic pointer pull,
 * damped spring return, and kinetic ↘ slide on hover.
 */
export function MagneticCtaButton() {
  const hostRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.45 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !window.matchMedia("(pointer: fine) and (hover: hover)").matches)
    ) {
      return;
    }
    const el = hostRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 4;
    const dy = ((event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 4;
    rawX.set(Math.max(-4, Math.min(4, dx)));
    rawY.set(Math.max(-4, Math.min(4, dy)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <m.div
      ref={hostRef}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-flex"
    >
      <Link
        href="#work"
        className="group inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-[var(--ink-primary)] px-5 py-2.5 text-[13px] font-medium tracking-[0.01em] text-[var(--bg-canvas)] transition-colors duration-200 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
      >
        <span>See my work</span>
        <ArrowDownRight
          size={14}
          strokeWidth={1.65}
          className="transition-transform duration-200 ease-out group-hover:translate-x-[2px] group-hover:translate-y-[2px]"
        />
      </Link>
    </m.div>
  );
}
