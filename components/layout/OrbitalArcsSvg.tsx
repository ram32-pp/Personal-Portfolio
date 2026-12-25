type OrbitalArcVariant =
  | "orbit-hero"
  | "orbit-claro"
  | "ground-a"
  | "ground-b"
  | "ground-c"
  | "ground-d";

interface OrbitalArcsSvgProps {
  variant: OrbitalArcVariant;
  className?: string;
}

/**
 * Minimalist concentric circular orbital arcs inspired by satellite ground tracks.
 * Pure vector strokes with zero coordinate text, degree labels, or crosshairs.
 */
export function OrbitalArcsSvg({
  variant,
  className = "",
}: OrbitalArcsSvgProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      {variant === "orbit-hero" && (
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(1080 410)">
            <circle r="260" stroke="rgba(79, 209, 197, 0.08)" strokeWidth="1" />
            <circle r="440" stroke="rgba(79, 209, 197, 0.08)" strokeWidth="1" />
            <circle r="650" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
            <circle r="880" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
            <path
              d="M -462 -294 A 548 548 0 0 0 -198 511"
              stroke="rgba(79, 209, 197, 0.11)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
          </g>
        </svg>
      )}

      {variant === "orbit-claro" && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(1240 220)">
            <circle r="260" stroke="rgba(79, 209, 197, 0.08)" strokeWidth="1" />
            <circle r="440" stroke="rgba(79, 209, 197, 0.08)" strokeWidth="1" />
            <circle r="650" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
            <circle r="880" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
            <path
              d="M -540 110 A 552 552 0 0 0 -140 534"
              stroke="rgba(79, 209, 197, 0.1)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
          </g>
        </svg>
      )}

      {variant === "ground-a" && (
        <svg
          viewBox="0 0 1440 1100"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(-140 620)">
            <circle r="680" stroke="rgba(15, 118, 110, 0.07)" strokeWidth="1" />
            <circle r="980" stroke="rgba(17, 24, 32, 0.045)" strokeWidth="1" />
            <circle r="1320" stroke="rgba(17, 24, 32, 0.045)" strokeWidth="1" />
          </g>
        </svg>
      )}

      {variant === "ground-b" && (
        <svg
          viewBox="0 0 1440 720"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(1580 260)">
            <circle r="620" stroke="rgba(15, 118, 110, 0.07)" strokeWidth="1" />
            <circle r="940" stroke="rgba(17, 24, 32, 0.045)" strokeWidth="1" />
          </g>
        </svg>
      )}

      {variant === "ground-c" && (
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(-180 340)">
            <circle r="660" stroke="rgba(17, 24, 32, 0.045)" strokeWidth="1" />
            <circle r="980" stroke="rgba(15, 118, 110, 0.07)" strokeWidth="1" />
          </g>
        </svg>
      )}

      {variant === "ground-d" && (
        <svg
          viewBox="0 0 1440 720"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(1520 620)">
            <circle r="580" stroke="rgba(15, 118, 110, 0.07)" strokeWidth="1" />
            <circle r="900" stroke="rgba(17, 24, 32, 0.045)" strokeWidth="1" />
            <circle r="1240" stroke="rgba(17, 24, 32, 0.045)" strokeWidth="1" />
          </g>
        </svg>
      )}
    </div>
  );
}
