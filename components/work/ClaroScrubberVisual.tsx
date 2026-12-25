"use client";

import { useEffect, useRef, useState } from "react";
import { MEDIA_ASSETS } from "@/data/media";
import { CLARO_CORRIDORS } from "@/data/projects";
import type { ClaroCorridor } from "@/types/portfolio";
import { SafeMediaFrame } from "@/components/system/SafeMediaFrame";

function hash2d(ix: number, iy: number, seed: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function valueNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smoothstep(x - ix);
  const fy = smoothstep(y - iy);

  const a = hash2d(ix, iy, seed);
  const b = hash2d(ix + 1, iy, seed);
  const c = hash2d(ix, iy + 1, seed);
  const d = hash2d(ix + 1, iy + 1, seed);

  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

function terrainElevation(u: number, v: number, seed: number): number {
  let sum = 0;
  let amp = 0.56;
  let freq = 2.6;
  for (let o = 0; o < 4; o++) {
    sum += valueNoise(u * freq, v * freq, seed + o * 19) * amp;
    freq *= 1.9;
    amp *= 0.48;
  }
  return Math.max(0, Math.min(1, sum));
}

interface CorridorGeometry {
  primary: [number, number][];
  secondary?: [number, number][];
  lobes: { u: number; v: number; sx: number; sy: number; r: number; amp: number }[];
  flagIndices: number[];
  dash: number[];
}

const CORRIDOR_GEOMETRY: Record<string, CorridorGeometry> = {
  "jamshoro-karachi": {
    primary: [
      [0.14, 0.78],
      [0.27, 0.68],
      [0.42, 0.57],
      [0.57, 0.45],
      [0.71, 0.34],
      [0.84, 0.24],
    ],
    lobes: [
      { u: 0.42, v: 0.57, sx: 1.08, sy: 1.25, r: 0.036, amp: 0.94 },
      { u: 0.71, v: 0.34, sx: 1.15, sy: 1.32, r: 0.028, amp: 0.86 },
      { u: 0.27, v: 0.68, sx: 1.3, sy: 1.4, r: 0.022, amp: 0.55 },
    ],
    flagIndices: [2, 4],
    dash: [6, 4],
  },
  "dhabeji-bin-qasim": {
    primary: [
      [0.2, 0.82],
      [0.2, 0.61],
      [0.37, 0.61],
      [0.42, 0.35],
      [0.64, 0.29],
      [0.83, 0.41],
    ],
    lobes: [
      { u: 0.42, v: 0.35, sx: 1.22, sy: 1.2, r: 0.032, amp: 0.92 },
      { u: 0.2, v: 0.68, sx: 1.0, sy: 1.42, r: 0.03, amp: 0.72 },
      { u: 0.75, v: 0.36, sx: 1.12, sy: 1.35, r: 0.026, amp: 0.64 },
    ],
    flagIndices: [3],
    dash: [8, 4],
  },
  "rohri-canal": {
    primary: [
      [0.08, 0.42],
      [0.25, 0.34],
      [0.44, 0.45],
      [0.62, 0.59],
      [0.78, 0.56],
      [0.92, 0.46],
    ],
    secondary: [
      [0.08, 0.49],
      [0.25, 0.41],
      [0.44, 0.52],
      [0.62, 0.66],
      [0.78, 0.63],
      [0.92, 0.53],
    ],
    lobes: [
      { u: 0.62, v: 0.62, sx: 0.92, sy: 1.65, r: 0.038, amp: 0.9 },
      { u: 0.3, v: 0.38, sx: 0.98, sy: 1.55, r: 0.028, amp: 0.62 },
    ],
    flagIndices: [1, 3],
    dash: [3, 5],
  },
  "jhimpir-gharo": {
    primary: [
      [0.22, 0.24],
      [0.37, 0.36],
      [0.52, 0.48],
      [0.67, 0.6],
      [0.82, 0.71],
    ],
    secondary: [
      [0.16, 0.39],
      [0.31, 0.51],
      [0.46, 0.63],
      [0.61, 0.74],
      [0.75, 0.84],
    ],
    lobes: [
      { u: 0.37, v: 0.36, sx: 1.25, sy: 1.25, r: 0.024, amp: 0.95 },
      { u: 0.67, v: 0.6, sx: 1.18, sy: 1.22, r: 0.026, amp: 0.84 },
      { u: 0.46, v: 0.63, sx: 1.35, sy: 1.15, r: 0.022, amp: 0.72 },
    ],
    flagIndices: [1, 3],
    dash: [4, 3],
  },
};

function getCorridorGeometry(corridor: ClaroCorridor): CorridorGeometry {
  return CORRIDOR_GEOMETRY[corridor.id] ?? CORRIDOR_GEOMETRY["jamshoro-karachi"];
}

function deformationField(u: number, v: number, corridor: ClaroCorridor): number {
  const geom = getCorridorGeometry(corridor);
  const wobble = (valueNoise(u * 3.8, v * 3.8, corridor.seed + 71) - 0.5) * 0.055;
  let peak = 0;
  for (const lobe of geom.lobes) {
    const d = Math.hypot((u - lobe.u) * lobe.sx, (v - lobe.v) * lobe.sy);
    const val = Math.exp(-Math.pow(d + wobble, 2) / lobe.r) * lobe.amp;
    peak = Math.max(peak, val);
  }
  return Math.max(0, Math.min(1, peak));
}

function drawCorridorCanvas(
  canvas: HTMLCanvasElement,
  corridor: ClaroCorridor,
  mode: "optical" | "insar"
) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(320, Math.round(rect.width));
  const height = Math.max(200, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const gw = 160;
  const gh = Math.max(72, Math.round((gw * height) / width));
  const off = document.createElement("canvas");
  off.width = gw;
  off.height = gh;
  const octx = off.getContext("2d");
  if (!octx) return;

  const elevGrid = new Float32Array(gw * gh);
  const defGrid = new Float32Array(gw * gh);

  for (let y = 0; y < gh; y++) {
    const v = y / (gh - 1);
    for (let x = 0; x < gw; x++) {
      const u = x / (gw - 1);
      elevGrid[y * gw + x] = terrainElevation(u, v, corridor.seed);
      defGrid[y * gw + x] = deformationField(u, v, corridor);
    }
  }

  const img = octx.createImageData(gw, gh);
  const data = img.data;

  for (let y = 0; y < gh; y++) {
    const ym = Math.max(0, y - 1);
    const yp = Math.min(gh - 1, y + 1);
    for (let x = 0; x < gw; x++) {
      const xm = Math.max(0, x - 1);
      const xp = Math.min(gw - 1, x + 1);

      const elev = elevGrid[y * gw + x];
      const def = defGrid[y * gw + x];
      const dx = (elevGrid[y * gw + xp] - elevGrid[y * gw + xm]) * 6.5;
      const dy = (elevGrid[yp * gw + x] - elevGrid[ym * gw + x]) * 6.5;
      const shade = Math.max(0.76, Math.min(1.18, 0.98 - dx * 0.45 - dy * 0.52));

      const idx = (y * gw + x) * 4;

      if (mode === "optical") {
        const base = (128 + (elev - 0.5) * 96) * shade;
        data[idx] = Math.min(255, Math.max(0, Math.round(base + 4)));
        data[idx + 1] = Math.min(255, Math.max(0, Math.round(base + 2)));
        data[idx + 2] = Math.min(255, Math.max(0, Math.round(base - 4)));
        data[idx + 3] = 255;
      } else {
        const base = (72 + (elev - 0.5) * 58) * shade;
        let r = base - 4;
        let g = base + 2;
        let b = base + 10;

        if (def > 0.16) {
          const band = Math.min(1, (def - 0.16) / 0.84);
          let tr = 15;
          let tg = 118;
          let tb = 110;
          let alpha = 0.22;

          if (def > 0.68) {
            tr = 217;
            tg = 119;
            tb = 6;
            alpha = 0.46;
          } else if (def > 0.44) {
            tr = 32;
            tg = 178;
            tb = 170;
            alpha = 0.34;
          } else if (def > 0.28) {
            tr = 56;
            tg = 189;
            tb = 248;
            alpha = 0.24;
          }

          r = r * (1 - alpha) + tr * alpha;
          g = g * (1 - alpha) + tg * alpha;
          b = b * (1 - alpha) + tb * alpha + band * 4;
        }

        data[idx] = Math.min(255, Math.max(0, Math.round(r)));
        data[idx + 1] = Math.min(255, Math.max(0, Math.round(g)));
        data[idx + 2] = Math.min(255, Math.max(0, Math.round(b)));
        data[idx + 3] = 255;
      }
    }
  }

  octx.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(off, 0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.strokeStyle =
    mode === "insar"
      ? "rgba(237, 237, 235, 0.09)"
      : "rgba(18, 20, 23, 0.12)";
  ctx.lineWidth = 0.75;
  for (let i = 1; i < 6; i++) {
    const gx = (width / 6) * i;
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.stroke();
  }
  for (let j = 1; j < 4; j++) {
    const gy = (height / 4) * j;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(width, gy);
    ctx.stroke();
  }

  const contourField = mode === "insar" ? defGrid : elevGrid;
  const levels =
    mode === "insar"
      ? [
          { t: 0.2, color: "rgba(56, 189, 248, 0.45)", lw: 1.0 },
          { t: 0.34, color: "rgba(56, 189, 248, 0.65)", lw: 1.1 },
          { t: 0.48, color: "rgba(32, 178, 170, 0.85)", lw: 1.2 },
          { t: 0.62, color: "rgba(245, 158, 11, 0.85)", lw: 1.3 },
          { t: 0.76, color: "rgba(217, 119, 6, 0.95)", lw: 1.4 },
        ]
      : [
          { t: 0.36, color: "rgba(18, 20, 23, 0.16)", lw: 0.75 },
          { t: 0.5, color: "rgba(18, 20, 23, 0.2)", lw: 0.8 },
          { t: 0.64, color: "rgba(18, 20, 23, 0.18)", lw: 0.75 },
        ];

  const cellW = width / (gw - 1);
  const cellH = height / (gh - 1);

  for (const level of levels) {
    ctx.strokeStyle = level.color;
    ctx.lineWidth = level.lw;
    ctx.beginPath();

    for (let y = 0; y < gh - 1; y++) {
      for (let x = 0; x < gw - 1; x++) {
        const tl = contourField[y * gw + x] - level.t;
        const tr = contourField[y * gw + x + 1] - level.t;
        const br = contourField[(y + 1) * gw + x + 1] - level.t;
        const bl = contourField[(y + 1) * gw + x] - level.t;

        const mask =
          (tl >= 0 ? 8 : 0) |
          (tr >= 0 ? 4 : 0) |
          (br >= 0 ? 2 : 0) |
          (bl >= 0 ? 1 : 0);

        if (mask === 0 || mask === 15) continue;

        const lerp = (v1: number, v2: number) =>
          v1 === v2 ? 0.5 : Math.max(0, Math.min(1, v1 / (v1 - v2)));

        const top: [number, number] = [(x + lerp(tl, tr)) * cellW, y * cellH];
        const right: [number, number] = [(x + 1) * cellW, (y + lerp(tr, br)) * cellH];
        const bottom: [number, number] = [(x + lerp(bl, br)) * cellW, (y + 1) * cellH];
        const left: [number, number] = [x * cellW, (y + lerp(tl, bl)) * cellH];

        const seg = (a: [number, number], b: [number, number]) => {
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
        };

        switch (mask) {
          case 1:
          case 14:
            seg(left, bottom);
            break;
          case 2:
          case 13:
            seg(bottom, right);
            break;
          case 3:
          case 12:
            seg(left, right);
            break;
          case 4:
          case 11:
            seg(top, right);
            break;
          case 5:
            seg(left, top);
            seg(bottom, right);
            break;
          case 6:
          case 9:
            seg(top, bottom);
            break;
          case 7:
          case 8:
            seg(left, top);
            break;
          case 10:
            seg(top, right);
            seg(left, bottom);
            break;
        }
      }
    }
    ctx.stroke();
  }

  const geom = getCorridorGeometry(corridor);
  const pts: [number, number][] = geom.primary.map(([nu, nv]) => [
    width * nu,
    height * nv,
  ]);

  const drawPolyline = (linePts: [number, number][], isSecondary = false) => {
    ctx.beginPath();
    ctx.moveTo(linePts[0][0], linePts[0][1]);
    for (let i = 1; i < linePts.length; i++) {
      ctx.lineTo(linePts[i][0], linePts[i][1]);
    }
    ctx.strokeStyle =
      mode === "insar"
        ? isSecondary
          ? "rgba(79, 209, 197, 0.72)"
          : "rgba(56, 189, 248, 0.95)"
        : isSecondary
          ? "rgba(18, 20, 23, 0.52)"
          : "rgba(18, 20, 23, 0.8)";
    ctx.lineWidth = mode === "insar" ? (isSecondary ? 1.5 : 2) : isSecondary ? 1.1 : 1.5;
    ctx.setLineDash(geom.dash);
    ctx.stroke();
    ctx.setLineDash([]);
  };

  drawPolyline(pts, false);
  if (geom.secondary) {
    const secPts: [number, number][] = geom.secondary.map(([nu, nv]) => [
      width * nu,
      height * nv,
    ]);
    drawPolyline(secPts, true);
    secPts.forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(px, py, mode === "insar" ? 3.2 : 2.6, 0, Math.PI * 2);
      ctx.fillStyle = mode === "insar" ? "#4FD1C5" : "#F5F4F0";
      ctx.fill();
      ctx.strokeStyle = mode === "insar" ? "#0A1324" : "#121417";
      ctx.lineWidth = 1.1;
      ctx.stroke();
    });
  }

  pts.forEach(([px, py], idx) => {
    const isFlag = geom.flagIndices.includes(idx);
    ctx.beginPath();
    ctx.arc(px, py, mode === "insar" ? (isFlag ? 5 : 3.8) : 3.2, 0, Math.PI * 2);
    if (mode === "insar") {
      ctx.fillStyle = isFlag ? "#F2A93B" : "#4FD1C5";
    } else {
      ctx.fillStyle = "#F5F4F0";
    }
    ctx.fill();
    ctx.strokeStyle = mode === "insar" ? "#0A1324" : "#121417";
    ctx.lineWidth = 1.3;
    ctx.stroke();
  });

  ctx.restore();
}

function CorridorCanvasLayer({
  corridor,
  mode,
}: {
  corridor: ClaroCorridor;
  mode: "optical" | "insar";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let raf = window.requestAnimationFrame(() =>
      drawCorridorCanvas(canvas, corridor, mode)
    );
    const onResize = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(() =>
        drawCorridorCanvas(canvas, corridor, mode)
      );
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [corridor, mode]);

  return (
    <div className="relative h-full w-full">
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-label={`${corridor.name} ${mode === "optical" ? "optical" : "InSAR"} simulation`}
      />
    </div>
  );
}

const CORRIDOR_LABELS: Record<string, string> = {
  "jamshoro-karachi": "Jamshoro–Karachi 500 kV",
  "dhabeji-bin-qasim": "Dhabeji–Bin Qasim 132 kV",
  "rohri-canal": "Rohri Canal",
  "jhimpir-gharo": "Jhimpir–Gharo",
};

const CORRIDOR_SHOT_MAP: Partial<
  Record<string, "claro_insar" | "claro_dhabeji" | "claro_rohri" | "claro_optical">
> = {
  "jamshoro-karachi": "claro_insar",
  "dhabeji-bin-qasim": "claro_dhabeji",
  "rohri-canal": "claro_rohri",
  "jhimpir-gharo": "claro_optical",
};

type ClaroStepId = "detect" | "assess" | "act";

const CLARO_WORKFLOW: { id: ClaroStepId; label: string; detail: string }[] = [
  {
    id: "detect",
    label: "Detect",
    detail:
      "Sentinel-1 IW SLC scenes via ASF HyP3 and Sentinel-2 L2A imagery via Google Earth Engine share matching GeoJSON corridor bounds.",
  },
  {
    id: "assess",
    label: "Assess",
    detail:
      "Reproducible Python/Jupyter notebooks screen relative surface-movement patterns before surfacing them in the corridor viewer.",
  },
  {
    id: "act",
    label: "Act",
    detail:
      "Teams prioritize which transmission or canal segments warrant field inspection—never treating satellite flags as structural confirmation.",
  },
];

export function ClaroScrubberVisual() {
  const [selectedId, setSelectedId] = useState(CLARO_CORRIDORS[0].id);
  const [activeStep, setActiveStep] = useState<ClaroStepId>("detect");
  const corridor =
    CLARO_CORRIDORS.find((item) => item.id === selectedId) ?? CLARO_CORRIDORS[0];
  const currentStep =
    CLARO_WORKFLOW.find((s) => s.id === activeStep) ?? CLARO_WORKFLOW[0];

  const assetKey = CORRIDOR_SHOT_MAP[corridor.id];
  const shotAsset = assetKey ? MEDIA_ASSETS[assetKey] : null;
  const showRawCapture = Boolean(shotAsset?.available);

  return (
    <div className="flex flex-col overflow-hidden border border-[#23334E] bg-[#111D33]">
      {/* Clean 4 corridor tabs */}
      <div
        role="group"
        aria-label="Select Claro corridor"
        className="grid grid-cols-2 divide-x divide-y divide-[#23334E] border-b border-[#23334E] bg-[#0A1324] lg:grid-cols-4 lg:divide-y-0"
      >
        {CLARO_CORRIDORS.map((item) => {
          const active = item.id === corridor.id;
          return (
            <button
              key={item.id}
              type="button"
              suppressHydrationWarning
              onClick={() => setSelectedId(item.id)}
              aria-pressed={active}
              className={`truncate border-t-2 px-4 py-3 text-center text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                active
                  ? "border-t-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)]"
                  : "border-t-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {CORRIDOR_LABELS[item.id] ?? item.name}
            </button>
          );
        })}
      </div>

      {/* Main corridor map stage + single illustrative alert summary (no nested sidebar or metric grid) */}
      <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] bg-[var(--media-stage-bg)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        <div className="relative overflow-hidden lg:col-span-8">
          {showRawCapture && shotAsset ? (
            <SafeMediaFrame
              key={shotAsset.src}
              poster={shotAsset.src}
              alt={shotAsset.alt}
              preferFallback={false}
              priority="high"
              radarCalibrate={false}
              objectFit="cover"
              stageBgClass="bg-[#0A1324]"
              objectPosition="top"
              hoverZoom
              lightboxMeta={{
                title: shotAsset.title,
                year: shotAsset.year,
                category: shotAsset.category,
                caption: shotAsset.caption,
              }}
              className="aspect-[16/10] w-full"
              fallback={<CorridorCanvasLayer corridor={corridor} mode="insar" />}
            />
          ) : (
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <CorridorCanvasLayer corridor={corridor} mode="insar" />
              <div className="pointer-events-none absolute inset-0 flex items-end justify-start p-3">
                <span className="border border-[#23334E] bg-[#0A1324]/88 px-2.5 py-1 text-[11px] font-medium text-[#C5D0DF] tabular-mono">
                  Preview screenshot missing — add /public/media/claro/{corridor.id}.png
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Single selected alert panel — clearly labelled illustrative demo data, never a bare [CRITICAL] badge */}
        <div className="flex flex-col justify-between gap-5 bg-[#0D1A2E] p-5 lg:col-span-4 lg:p-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-medium tracking-[0.06em] text-[var(--accent)] uppercase tabular-mono">
                {corridor.code} · {corridor.assetClass}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#F2A93B]/35 bg-[#F2A93B]/10 px-2 py-0.5 text-[10.5px] font-medium text-[#F2A93B]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F2A93B]" />
                <span>Inspection flag</span>
              </span>
            </div>

            <h4 className="text-[17px] font-medium leading-[1.25] tracking-[-0.02em] text-[#F3F5F4]">
              {corridor.name}
            </h4>

            <p className="text-[13px] leading-[1.6] text-[#C5D0DF]">
              {corridor.caption}
            </p>

            <p className="pt-1 text-[11px] text-[#93A3B8] tabular-mono">
              {corridor.coords}
            </p>
          </div>

          <div className="space-y-2 border-t border-[#23334E] pt-3.5 text-[11.5px]">
            <div className="font-medium text-[#F2A93B]">
              Demo screening · illustrative data
            </div>
            <p className="leading-[1.45] text-[#93A3B8]">
              Select a corridor tab above or open the capture to inspect full-resolution telemetry.
            </p>
          </div>
        </div>
      </div>

      {/* 3-step Detect / Assess / Act interactive workflow */}
      <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <div
          role="tablist"
          aria-label="Claro screening workflow"
          className="grid grid-cols-3 divide-x divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]"
        >
          {CLARO_WORKFLOW.map((step, idx) => {
            const active = step.id === currentStep.id;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                suppressHydrationWarning
                aria-selected={active}
                onClick={() => setActiveStep(step.id)}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 text-[12px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--bg-surface)]/70 hover:text-[var(--ink-primary)]"
                }`}
              >
                <span className="text-[10.5px] opacity-70 tabular-mono">
                  0{idx + 1}
                </span>
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>

        <p className="px-4 py-3 text-[12.5px] leading-[1.55] text-[var(--ink-secondary)]">
          {currentStep.detail}
        </p>
      </div>

      {/* Honest InSAR scope note */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 px-4 py-2.5 text-[11.5px] leading-[1.45] text-[var(--ink-muted)]">
        <span>
          InSAR flags surface movement for field inspection. It does not confirm
          structural damage.
        </span>
        <span className="shrink-0 font-medium text-[#F2A93B]">
          Demo screening · illustrative data
        </span>
      </div>
    </div>
  );
}

