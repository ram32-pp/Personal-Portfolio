"use client";

import { useRef, useSyncExternalStore } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { OrbitalArcsSvg } from "@/components/layout/OrbitalArcsSvg";

const emptySubscribe = () => () => {};
const getMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

function ParallaxArcsLayer({
  hostRef,
}: {
  hostRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: hostRef,
    offset: ["start start", "end start"],
  });
  const driftY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <m.div style={{ y: driftY }} className="relative h-full w-full">
      <OrbitalArcsSvg variant="orbit-hero" />
    </m.div>
  );
}

/**
 * Minimalist concentric orbital arcs behind the hero with subtle scroll drift.
 */
export function OrbitalTrackSvg() {
  const hostRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getMountedSnapshot,
    getServerMountedSnapshot
  );

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {mounted ? (
        <ParallaxArcsLayer hostRef={hostRef} />
      ) : (
        <OrbitalArcsSvg variant="orbit-hero" />
      )}
    </div>
  );
}
