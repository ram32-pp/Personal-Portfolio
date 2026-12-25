"use client";

import { useState } from "react";
import { MEDIA_ASSETS } from "@/data/media";
import { SafeMediaFrame } from "@/components/system/SafeMediaFrame";

const SCHEMATIC_PINGS = [
  {
    id: "ping-1",
    x: 196,
    y: 112,
    w: 164,
    state: "VERIFIED · VOICE+LOC",
    accent: true,
  },
  {
    id: "ping-2",
    x: 248,
    y: 192,
    w: 154,
    state: "TRIAGED · TEXT+LOC",
    accent: false,
  },
  {
    id: "ping-3",
    x: 102,
    y: 234,
    w: 132,
    state: "QUEUED · VOICE",
    accent: false,
  },
];

interface ReliefGridVisualProps {
  viewMode?: "screenshot" | "wireframe";
}

/**
 * ReliefGrid-AI screenshot / schematic triage map strictly depicting
 * voice, text, and location channels only.
 */
export function ReliefGridVisual({ viewMode }: ReliefGridVisualProps) {
  const media = MEDIA_ASSETS.reliefgrid_ai;
  const activeMode = viewMode ?? (media.available ? "screenshot" : "wireframe");
  const [shotState, setShotState] = useState<"loading" | "loaded" | "error">("loading");

  const wireframeStage = (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[var(--bg-canvas)]">
      <svg
        viewBox="0 0 460 300"
        preserveAspectRatio="xMidYMid meet"
        className="block h-full max-h-[320px] w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Schematic regional map showing voice, text, and location triage pings"
      >
        <g stroke="var(--border-hairline)" strokeWidth="0.75">
          <line x1="76" y1="0" x2="76" y2="300" />
          <line x1="168" y1="0" x2="168" y2="300" />
          <line x1="260" y1="0" x2="260" y2="300" />
          <line x1="352" y1="0" x2="352" y2="300" />
          <line x1="0" y1="68" x2="460" y2="68" />
          <line x1="0" y1="150" x2="460" y2="150" />
          <line x1="0" y1="232" x2="460" y2="232" />
        </g>

        <path
          d="M 0 256 C 58 248, 112 238, 166 226 C 222 214, 274 226, 326 244 C 378 262, 420 250, 460 240"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <path
          d="M 0 270 C 64 262, 118 252, 174 240 C 230 228, 282 240, 334 258 C 386 276, 426 264, 460 254"
          stroke="var(--border-hairline)"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />

        <g transform="translate(226 156)">
          <circle r="42" stroke="var(--border-strong)" strokeWidth="0.85" strokeDasharray="2 4" />
          <circle r="86" stroke="var(--border-strong)" strokeWidth="0.8" strokeDasharray="3 6" />
          <circle r="130" stroke="var(--border-hairline)" strokeWidth="0.8" />
          <text x="46" y="-5" fill="var(--ink-secondary)" fontSize="11" fontFamily="var(--font-mono-face), monospace">
            5 km
          </text>
          <text x="90" y="-5" fill="var(--ink-secondary)" fontSize="11" fontFamily="var(--font-mono-face), monospace">
            15 km
          </text>
          <text x="134" y="-5" fill="var(--ink-secondary)" fontSize="11" fontFamily="var(--font-mono-face), monospace">
            30 km
          </text>
        </g>

        {SCHEMATIC_PINGS.map((ping) => (
          <g key={ping.id} transform={`translate(${ping.x} ${ping.y})`}>
            <circle
              r={ping.accent ? 17 : 12}
              stroke={ping.accent ? "var(--accent)" : "var(--border-strong)"}
              strokeWidth="1"
            />
            <circle r="4.2" fill={ping.accent ? "var(--accent)" : "var(--signal)"} />
            <rect
              x="14"
              y="-13"
              width={ping.w}
              height="24"
              rx="1"
              fill="var(--bg-elevated)"
              stroke={ping.accent ? "var(--accent)" : "var(--border-strong)"}
              strokeWidth="0.9"
            />
            <text
              x="22"
              y="3"
              fill="var(--ink-primary)"
              fontSize="10.4"
              fontWeight="500"
              fontFamily="var(--font-mono-face), monospace"
              letterSpacing="0.04em"
            >
              {ping.state}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      {activeMode === "screenshot" ? (
        <SafeMediaFrame
          poster={media.src}
          alt={media.alt}
          preferFallback={!media.available}
          priority="high"
          radarCalibrate={media.radarCalibrate}
          objectFit="cover"
          stageBgClass="bg-[var(--bg-canvas)]"
          objectPosition="top"
          hoverZoom
          onLoadStateChange={setShotState}
          lightboxMeta={{
            title: media.title,
            year: media.year,
            category: media.category,
            caption: media.caption,
          }}
          className="absolute inset-0 h-full w-full"
          fallback={wireframeStage}
        />
      ) : (
        wireframeStage
      )}

      {activeMode === "screenshot" && shotState === "error" && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 bg-black/70 px-2.5 py-1 text-[11px] text-[#EDEDEB]">
          Capture unavailable — showing map
        </div>
      )}
    </div>
  );
}
