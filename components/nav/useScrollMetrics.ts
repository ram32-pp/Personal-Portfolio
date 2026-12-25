"use client";

import { useEffect } from "react";

/**
 * Zero-re-render passive scroll progress broadcaster via requestAnimationFrame.
 * Calls `onUpdate(progress)` with a clamped [0, 1] float whenever scroll or resize occurs.
 */
export function useScrollProgressCallback(
  onUpdate: (progress: number) => void
) {
  useEffect(() => {
    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      onUpdate(progress);
    };

    const schedule = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedule)
        : null;
    if (ro) {
      ro.observe(document.documentElement);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro?.disconnect();
    };
  }, [onUpdate]);
}
