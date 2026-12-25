import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ReticleFrameProps {
  children: ReactNode;
  className?: string;
  alwaysVisibleInRadar?: boolean;
}

/**
 * Overlays four 9px x 9px L-shaped optical registration corners.
 * Optical resting: 0 -> Hover: 0.45 -> Radar active: 0.85.
 */
export function ReticleFrame({
  children,
  className,
  alwaysVisibleInRadar = true,
}: ReticleFrameProps) {
  const radarClass = alwaysVisibleInRadar
    ? "group-hover/reticle:opacity-45 [[data-spectrum=radar]_&]:opacity-85 [[data-spectrum=radar]_&]:group-hover/reticle:opacity-100"
    : "group-hover/reticle:opacity-55";

  return (
    <div className={cn("group/reticle relative", className)}>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-px -left-px z-10 h-[9px] w-[9px] border-t border-l border-[var(--signal)] opacity-0 transition-opacity duration-300",
          radarClass
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-px -right-px z-10 h-[9px] w-[9px] border-t border-r border-[var(--signal)] opacity-0 transition-opacity duration-300",
          radarClass
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-px -bottom-px z-10 h-[9px] w-[9px] border-r border-b border-[var(--signal)] opacity-0 transition-opacity duration-300",
          radarClass
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-px -left-px z-10 h-[9px] w-[9px] border-b border-l border-[var(--signal)] opacity-0 transition-opacity duration-300",
          radarClass
        )}
      />
    </div>
  );
}
