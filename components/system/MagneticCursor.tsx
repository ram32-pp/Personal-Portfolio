"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fine-pointer magnetic micro-badge cursor.
 * Invisible everywhere except elements carrying data-cursor="LABEL".
 */
export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: -100, y: -100 });
  const currentRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const animate = () => {
      const lerp = prefersReduced ? 1 : 0.18;
      currentRef.current.x +=
        (targetRef.current.x - currentRef.current.x) * lerp;
      currentRef.current.y +=
        (targetRef.current.y - currentRef.current.y) * lerp;

      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${currentRef.current.x + 14}px, ${currentRef.current.y + 14}px, 0)`;
      }
      rafRef.current = window.requestAnimationFrame(animate);
    };

    const handleMove = (event: PointerEvent) => {
      targetRef.current.x = event.clientX;
      targetRef.current.y = event.clientY;

      const el = event.target as HTMLElement | null;
      if (el?.closest("[data-nav-island]")) {
        setLabel((prev) => (prev === null ? prev : null));
        return;
      }
      const cursorHost = el?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = cursorHost?.dataset.cursor?.trim() || null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const handleLeave = () => setLabel(null);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("scroll", handleLeave, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("scroll", handleLeave);
      document.removeEventListener("pointerleave", handleLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={badgeRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-1 text-[10px] font-medium tracking-[0.09em] text-[var(--ink-primary)] uppercase tabular-mono transition-opacity duration-150"
      style={{
        opacity: label ? 1 : 0,
        willChange: "transform, opacity",
      }}
    >
      {label ?? ""}
    </div>
  );
}
