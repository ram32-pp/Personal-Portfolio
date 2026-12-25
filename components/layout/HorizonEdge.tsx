/**
 * Single atmospheric navy-to-light horizon edge dividing the orbital band
 * (Hero + Claro) from the ground band (software, capabilities, research, contact).
 */
export function HorizonEdge() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: "var(--horizon-top)" }}
    >
      <div
        className="pointer-events-none relative h-[76px] w-full sm:h-[96px] md:h-[116px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 92% at 50% 94%, rgba(79, 209, 197, 0.28) 0%, rgba(16, 36, 62, 0.55) 48%, transparent 82%)",
        }}
      >
        <svg
          viewBox="0 0 1440 116"
          preserveAspectRatio="none"
          className="block h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Faint outer orbital trajectory arc */}
          <path
            d="M0,98 Q720,4 1440,98"
            stroke="rgba(79, 209, 197, 0.26)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {/* Main curved transition from deep navy Orbit (#0A1324) into Ground white (#F3F5F4) */}
          <path
            d="M0,104 Q720,18 1440,104 L1440,116 L0,116 Z"
            fill="var(--horizon-bottom)"
          />
          {/* Crisp atmospheric horizon rim line */}
          <path
            d="M0,104 Q720,18 1440,104"
            stroke="var(--horizon-line)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

