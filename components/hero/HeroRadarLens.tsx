"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Radar,
  ScanEye,
  SplitSquareHorizontal,
  Sun,
} from "lucide-react";
import { CLARO_CORRIDORS } from "@/data/projects";
import type { ClaroCorridor } from "@/types/portfolio";

interface HeroRadarLensProps {
  hasOpticalImage: boolean;
  hasRadarImage: boolean;
  opticalSrc?: string;
  radarSrc?: string;
}

const DEFAULT_OPTICAL_SRC = "/assets/aistudio/optical_19fc1e71.jpg";
const DEFAULT_RADAR_SRC = "/assets/aistudio/radar_b49e9e64.jpg";
// Rest lens cleanly over the center-right Indus river crossing without clipping the 92px rim
const RESTING_LENS_POS = { x: 72, y: 42 };

type BaseLayer = "optical" | "radar";
type CompareMode = "lens" | "split";

interface ProjectedPoint {
  x: number;
  y: number;
}

interface CorridorMarker {
  corridor: ClaroCorridor;
  start: ProjectedPoint;
  end?: ProjectedPoint;
  anchor: ProjectedPoint;
}

// Parse "25.4304° N · 68.2802° E" style coordinates directly from CLARO_CORRIDORS
function parseLatLon(coords: string): { lat: number; lon: number }[] {
  const regex = /(\d+(?:\.\d+)?)°\s*N\s*·\s*(\d+(?:\.\d+)?)°\s*E/g;
  const results: { lat: number; lon: number }[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(coords)) !== null) {
    results.push({
      lat: Number.parseFloat(match[1]),
      lon: Number.parseFloat(match[2]),
    });
  }
  return results;
}

// Linear equirectangular projection inside safe inner margins (14%–86%)
function projectPoint(lat: number, lon: number): ProjectedPoint {
  const minLon = 66.75;
  const maxLon = 68.55;
  const minLat = 24.55;
  const maxLat = 26.95;

  const u = (lon - minLon) / (maxLon - minLon);
  const v = 1 - (lat - minLat) / (maxLat - minLat);

  return {
    x: 14 + Math.max(0, Math.min(1, u)) * 72,
    y: 16 + Math.max(0, Math.min(1, v)) * 66,
  };
}

function buildMarkers(): CorridorMarker[] {
  return CLARO_CORRIDORS.map((corridor) => {
    const pts = parseLatLon(corridor.coords);
    const start = pts[0] ? projectPoint(pts[0].lat, pts[0].lon) : { x: 50, y: 50 };
    const end = pts[1] ? projectPoint(pts[1].lat, pts[1].lon) : undefined;
    const anchor = end
      ? { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 }
      : start;
    return { corridor, start, end, anchor };
  });
}

function SchematicBackdrop({
  layer,
  markers,
}: {
  layer: BaseLayer;
  markers: CorridorMarker[];
}) {
  const isRadar = layer === "radar";

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: isRadar
          ? "radial-gradient(ellipse 80% 70% at 55% 42%, #132842 0%, #091322 58%, #060D1A 100%)"
          : "radial-gradient(ellipse 82% 72% at 45% 48%, #1C2D3F 0%, #0F1B2C 60%, #091220 100%)",
      }}
    >
      {/* Minimal concentric orbital arcs schematic (honest placeholder canvas) */}
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g
          transform="translate(360 210)"
          fill="none"
          stroke={isRadar ? "rgba(79, 209, 197, 0.22)" : "rgba(243, 245, 244, 0.11)"}
          strokeWidth="1"
        >
          <circle r="110" />
          <circle r="195" />
          <circle r="290" strokeOpacity="0.65" />
          <circle
            r="242"
            strokeDasharray="4 10"
            stroke={isRadar ? "rgba(79, 209, 197, 0.3)" : "rgba(243, 245, 244, 0.14)"}
          />
        </g>

        {/* Faint radar interferometric envelope cues */}
        {isRadar && (
          <g fill="none" stroke="rgba(242, 169, 59, 0.34)" strokeWidth="1" strokeDasharray="4 4">
            {markers.map(({ corridor, start, end }) =>
              end ? (
                <ellipse
                  key={corridor.id}
                  cx={((start.x + end.x) / 2) * 6.4}
                  cy={((start.y + end.y) / 2) * 4.0}
                  rx="44"
                  ry="24"
                />
              ) : (
                <circle
                  key={corridor.id}
                  cx={start.x * 6.4}
                  cy={start.y * 4.0}
                  r="24"
                />
              )
            )}
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * Single Optical/Radar comparison viewport inside the Hero.
 * Defaults to a circular cursor-following radar lens on desktop pointer devices,
 * and switches smoothly to a draggable split slider on touch screens or arrow keys.
 */
export function HeroRadarLens({
  hasOpticalImage,
  hasRadarImage,
  opticalSrc = DEFAULT_OPTICAL_SRC,
  radarSrc = DEFAULT_RADAR_SRC,
}: HeroRadarLensProps) {
  const markers = useMemo(() => buildMarkers(), []);
  const [finePointer, setFinePointer] = useState(false);
  const [compareMode, setCompareMode] = useState<CompareMode>("split");
  const [baseLayer, setBaseLayer] = useState<BaseLayer>("optical");
  const [split, setSplit] = useState(50);
  const [lensPos, setLensPos] = useState(RESTING_LENS_POS);
  const [lensHovered, setLensHovered] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(CLARO_CORRIDORS[0].id);

  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  // Default to circular cursor-following radar lens on desktop fine-pointer devices
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      setFinePointer(mq.matches);
      if (mq.matches) {
        setCompareMode("lens");
      } else {
        setCompareMode("split");
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const selectedMarker =
    markers.find((m) => m.corridor.id === selectedId) ?? markers[0];

  const overlayLayer: BaseLayer = baseLayer === "optical" ? "radar" : "optical";

  const updatePointerCoords = useCallback((clientX: number, clientY: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const xPct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(6, Math.min(94, ((clientY - rect.top) / rect.height) * 100));
    setLensPos({ x: xPct, y: yPct });
    setSplit(xPct);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    if (event.pointerType === "touch") {
      setCompareMode("split");
    }
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePointerCoords(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (compareMode === "lens" && event.pointerType === "mouse") {
      updatePointerCoords(event.clientX, event.clientY);
      return;
    }
    if (!draggingRef.current) return;
    updatePointerCoords(event.clientX, event.clientY);
  };

  const handlePointerLeave = () => {
    draggingRef.current = false;
    setLensHovered(false);
    // Rest cleanly near the center-right river crossing without clipping an edge
    setLensPos(RESTING_LENS_POS);
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      setLensHovered(true);
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore if capture was already released
    }
  };

  const handleSliderKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 4;
    if (
      event.key === "ArrowLeft" ||
      event.key === "ArrowRight" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      // Arrow-key users switch automatically to the draggable vertical split slider
      setCompareMode("split");
      if (event.key === "ArrowLeft") {
        setSplit((p) => Math.max(0, p - step));
      } else if (event.key === "ArrowRight") {
        setSplit((p) => Math.min(100, p + step));
      } else if (event.key === "Home") {
        setSplit(0);
      } else if (event.key === "End") {
        setSplit(100);
      }
    }
  };

  const handleSelectBaseLayer = (layer: BaseLayer) => {
    setBaseLayer(layer);
    if (compareMode === "split") {
      setSplit(layer === "optical" ? 84 : 16);
    }
  };

  const renderLayer = (layer: BaseLayer) => {
    if (layer === "optical") {
      return hasOpticalImage ? (
        // eslint-disable-next-line @next/next/no-img-element -- local aligned satellite raster
        <img
          src={opticalSrc}
          alt="Sentinel-2 L2A true-color optical satellite view of the Jamshoro–Kotri segment"
          loading="eager"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center brightness-[0.94] contrast-[1.04]"
          draggable={false}
        />
      ) : (
        <SchematicBackdrop layer="optical" markers={markers} />
      );
    }
    return hasRadarImage ? (
      // eslint-disable-next-line @next/next/no-img-element -- local aligned satellite raster
      <img
        src={radarSrc}
        alt="Sentinel-1 GRD VV backscatter radar view of the Jamshoro–Kotri segment"
        loading="eager"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center"
        draggable={false}
      />
    ) : (
      <SchematicBackdrop layer="radar" markers={markers} />
    );
  };

  const clipPathValue =
    compareMode === "lens"
      ? `circle(92px at ${lensPos.x}% ${lensPos.y}%)`
      : `inset(0 0 0 ${split}%)`;

  const lensTransition = lensHovered
    ? undefined
    : "left 280ms cubic-bezier(0.16, 1, 0.3, 1), top 280ms cubic-bezier(0.16, 1, 0.3, 1), clip-path 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease";

  return (
    <div className="flex w-full flex-col">
      <div className="flex w-full flex-col border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      {/* Single Optical / Radar base-layer control + Lens/Split mode + Demo data tag */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 sm:px-3.5">
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Satellite base layer"
            className="inline-flex items-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-[2px]"
          >
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => handleSelectBaseLayer("optical")}
              aria-pressed={baseLayer === "optical"}
              className={`inline-flex min-h-[28px] items-center gap-1.5 px-2.5 text-[11px] font-medium transition-colors ${
                baseLayer === "optical"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <Sun size={11.5} strokeWidth={1.75} aria-hidden="true" />
              <span>Optical</span>
            </button>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => handleSelectBaseLayer("radar")}
              aria-pressed={baseLayer === "radar"}
              className={`inline-flex min-h-[28px] items-center gap-1.5 px-2.5 text-[11px] font-medium transition-colors ${
                baseLayer === "radar"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <Radar size={11.5} strokeWidth={1.75} aria-hidden="true" />
              <span>Radar</span>
            </button>
          </div>

          {finePointer && (
            <button
              type="button"
              suppressHydrationWarning
              onClick={() =>
                setCompareMode((prev) => (prev === "lens" ? "split" : "lens"))
              }
              aria-label={
                compareMode === "lens"
                  ? "Switch to draggable split slider"
                  : "Switch to circular radar lens"
              }
              title={
                compareMode === "lens"
                  ? "Switch to split slider"
                  : "Switch to circular lens"
              }
              className="inline-flex h-[32px] items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 text-[10.5px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
            >
              {compareMode === "lens" ? (
                <>
                  <SplitSquareHorizontal size={12} strokeWidth={1.7} aria-hidden="true" />
                  <span>Split</span>
                </>
              ) : (
                <>
                  <ScanEye size={12} strokeWidth={1.7} aria-hidden="true" />
                  <span>Lens</span>
                </>
              )}
            </button>
          )}
        </div>

        <span className="text-[11px] font-medium text-[#F2A93B]">
          Demo data
        </span>
      </div>

      {/* Tight laptop-friendly comparison viewport */}
      <div
        ref={frameRef}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="relative aspect-[16/10] w-full max-h-[340px] overflow-hidden bg-[#060D1A] select-none lg:max-h-[355px] xl:max-h-[405px]"
      >
        {/* Base layer */}
        <div className="pointer-events-none absolute inset-0">
          {renderLayer(baseLayer)}
        </div>

        {/* Reveal layer: circular cursor-following lens (desktop) OR vertical split */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: clipPathValue,
            transition: compareMode === "lens" ? lensTransition : undefined,
          }}
        >
          {renderLayer(overlayLayer)}
        </div>

        {/* Subtle inner vignette so bright arid terrain integrates calmly with Orbit Navy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[8]"
          style={{
            background:
              "radial-gradient(ellipse 88% 84% at 50% 50%, transparent 56%, rgba(10, 19, 36, 0.36) 100%)",
          }}
        />

        {/* Single crisp centered placeholder notice only when imagery is absent */}
        {(!hasOpticalImage || !hasRadarImage) && (
          <div className="pointer-events-none absolute inset-0 z-[12] flex items-center justify-center p-4">
            <span className="inline-flex items-center gap-1.5 bg-[#0A1324]/78 px-3 py-1 text-[10.5px] font-medium tracking-[0.06em] text-[#C5D0DF] uppercase backdrop-blur-sm">
              <Layers size={11.5} strokeWidth={1.6} aria-hidden="true" />
              <span>Imagery to be added</span>
            </span>
          </div>
        )}

        {/* Real Claro corridor lines overlay */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {markers.map(({ corridor, start, end }) => {
            if (!end) return null;
            const isSelected = corridor.id === selectedMarker.corridor.id;
            return (
              <line
                key={corridor.id}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke={isSelected ? "#F2A93B" : "#4FD1C5"}
                strokeWidth={isSelected ? 0.6 : 0.4}
                strokeDasharray="1.8 1.4"
                opacity={isSelected ? 0.95 : 0.68}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {/* Dedicated accessible touch, pointer & keyboard slider surface */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare optical and radar satellite base layers"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(compareMode === "lens" ? lensPos.x : split)}
          data-cursor={compareMode === "lens" ? "LENS" : "DRAG"}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleSliderKeyDown}
          className={`absolute inset-0 z-[15] touch-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4FD1C5] ${
            compareMode === "lens" ? "cursor-crosshair" : "cursor-ew-resize"
          }`}
        />

        {/* Interactive corridor / tower markers from Claro data */}
        <div className="pointer-events-none absolute inset-0 z-20">
          {markers.map(({ corridor, anchor }) => {
            const isSelected = corridor.id === selectedMarker.corridor.id;
            return (
              <button
                key={corridor.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setSelectedId(corridor.id)}
                onFocus={() => setSelectedId(corridor.id)}
                aria-label={`${corridor.name} — ${corridor.assetClass} (demo data)`}
                aria-pressed={isSelected}
                style={{
                  left: `${anchor.x}%`,
                  top: `${anchor.y}%`,
                }}
                className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-3 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#F2A93B]"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2.5 w-2.5 rounded-full border border-[#0A1324] transition-transform duration-150 ${
                    isSelected
                      ? "scale-125 bg-[#F2A93B] ring-4 ring-[#F2A93B]/25"
                      : "bg-[#4FD1C5] group-hover:scale-115"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Minimal corner layer indicators */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-2.5 z-20 bg-[#0A1324]/82 px-2 py-0.5 text-[10px] font-medium tracking-[0.08em] text-[#F3F5F4] uppercase tabular-mono backdrop-blur-sm"
        >
          {baseLayer === "optical" ? "Optical base" : "SAR · VV base"}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-2.5 z-20 bg-[#0A1324]/82 px-2 py-0.5 text-[10px] font-medium tracking-[0.08em] text-[#4FD1C5] uppercase tabular-mono backdrop-blur-sm"
        >
          {overlayLayer === "radar"
            ? "SAR · VV"
            : compareMode === "lens"
              ? "Optical lens"
              : "Optical split"}
        </span>

        {/* Circular cursor-following aperture ring OR vertical split handle */}
        {compareMode === "lens" ? (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute z-30 h-[184px] w-[184px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4FD1C5] shadow-[0_8px_28px_rgba(0,0,0,0.45),0_0_0_1px_rgba(10,19,36,0.55),inset_0_0_22px_rgba(79,209,197,0.12)] ${
              lensHovered ? "opacity-100" : "opacity-85"
            }`}
            style={{
              left: `${lensPos.x}%`,
              top: `${lensPos.y}%`,
              transition: lensTransition,
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 z-30 w-px bg-[#4FD1C5]"
            style={{ left: `${split}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-[32px] w-[40px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#4FD1C5]/80 bg-[#0A1324]/92 text-[#F3F5F4] shadow-md">
              <ChevronLeft size={12} strokeWidth={1.9} className="-mr-0.5" />
              <ChevronRight size={12} strokeWidth={1.9} className="-ml-0.5" />
            </div>
          </div>
        )}
      </div>

      {/* Selected corridor readout + visible laptop-safe caption */}
      <div className="flex flex-col gap-0.5 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-[11.5px]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-medium text-[var(--ink-primary)]">
            {selectedMarker.corridor.name}
          </span>
          <span className="text-[10.5px] text-[var(--ink-muted)] tabular-mono">
            {selectedMarker.corridor.code} · {selectedMarker.corridor.assetClass}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[var(--ink-muted)]">
          <span className="truncate tabular-mono">
            Jamshoro–Kotri segment · 25.40° N, 68.26° E
          </span>
          <span className="shrink-0">
            {compareMode === "lens"
              ? "Move cursor to sweep lens"
              : "Drag or use arrow keys to compare"}
          </span>
        </div>
      </div>
      </div>
      <p className="mt-1.5 text-right text-[10px] leading-tight tracking-[0.02em] text-[var(--ink-muted)] tabular-mono">
        Contains modified Copernicus Sentinel data 2026 · S2 L2A / S1 GRD VV
      </p>
    </div>
  );
}
