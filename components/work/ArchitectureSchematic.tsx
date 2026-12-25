"use client";

import { useEffect, useState } from "react";
import type { ProjectItem } from "@/types/portfolio";

interface ArchitectureSchematicProps {
  schematic: NonNullable<ProjectItem["schematic"]>;
}

/**
 * Monochrome inline SVG architecture blueprint (viewBox 1000 x 360).
 * In Radar mode, subtle signal dots travel along directed edges unless
 * prefers-reduced-motion is active.
 */
export function ArchitectureSchematic({ schematic }: ArchitectureSchematicProps) {
  const [allowPulse, setAllowPulse] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAllowPulse(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const nodeMap = new Map(schematic.nodes.map((node) => [node.id, node]));

  const computeEdgePath = (fromId: string, toId: string): string | null => {
    const from = nodeMap.get(fromId);
    const to = nodeMap.get(toId);
    if (!from || !to) return null;

    const x1 = from.x + from.w;
    const y1 = from.y + from.h / 2;
    const x2 = to.x;
    const y2 = to.y + to.h / 2;
    const mx = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
  };

  return (
    <div
      data-cursor="SCHEMATIC"
      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-[10px] tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
        <span>{schematic.caption}</span>
        <span>VIEWBOX 1000×360</span>
      </div>

      <div className="overflow-x-auto p-3 md:p-5">
        <svg
          viewBox="0 0 1000 360"
          className="h-auto w-full min-w-[680px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={schematic.caption}
        >
          <defs>
            <marker
              id="schematic-arrow"
              markerWidth="7"
              markerHeight="7"
              refX="6"
              refY="3.5"
              orient="auto"
            >
              <path
                d="M 0 0 L 7 3.5 L 0 7"
                stroke="var(--border-strong)"
                strokeWidth="1"
                fill="none"
              />
            </marker>
          </defs>

          {/* Subtle blueprint guide grid */}
          <g stroke="var(--border-hairline)" strokeWidth="0.6" opacity="0.6">
            <line x1="0" y1="176" x2="1000" y2="176" strokeDasharray="2 6" />
            <line x1="255" y1="20" x2="255" y2="340" strokeDasharray="2 6" />
            <line x1="508" y1="20" x2="508" y2="340" strokeDasharray="2 6" />
            <line x1="748" y1="20" x2="748" y2="340" strokeDasharray="2 6" />
          </g>

          {/* Directed edges */}
          {schematic.edges.map((edge, idx) => {
            const d = computeEdgePath(edge.from, edge.to);
            if (!d) return null;
            const pathId = `edge-${edge.from}-${edge.to}-${idx}`;
            const from = nodeMap.get(edge.from)!;
            const to = nodeMap.get(edge.to)!;
            const lx = (from.x + from.w + to.x) / 2;
            const ly = (from.y + from.h / 2 + to.y + to.h / 2) / 2 - 8;

            return (
              <g key={pathId}>
                <path
                  id={pathId}
                  d={d}
                  stroke="var(--border-strong)"
                  strokeWidth="1.15"
                  strokeDasharray="4 4"
                  markerEnd="url(#schematic-arrow)"
                />
                {edge.label && (
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    fill="var(--ink-muted)"
                    fontSize="8.5"
                    fontFamily="var(--font-mono-face), monospace"
                    letterSpacing="0.08em"
                  >
                    {edge.label}
                  </text>
                )}
                {allowPulse && (
                  <circle
                    className="radar-only"
                    r="2.6"
                    fill="var(--signal)"
                  >
                    <animateMotion
                      dur={`${2.8 + (idx % 3) * 0.55}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {schematic.nodes.map((node, idx) => (
            <g key={node.id}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="1"
                fill="var(--bg-elevated)"
                stroke={node.accent ? "var(--accent)" : "var(--border-strong)"}
                strokeWidth={node.accent ? "1.35" : "1"}
              />
              {node.accent && (
                <rect
                  x={node.x + 1}
                  y={node.y + 1}
                  width={node.w - 2}
                  height="3"
                  fill="var(--accent)"
                />
              )}
              <text
                x={node.x + 14}
                y={node.y + 24}
                fill="var(--ink-muted)"
                fontSize="9"
                fontFamily="var(--font-mono-face), monospace"
                letterSpacing="0.09em"
              >
                0{idx + 1}
              </text>
              <text
                x={node.x + 14}
                y={node.y + 49}
                fill="var(--ink-primary)"
                fontSize="12.5"
                fontWeight="500"
                fontFamily="var(--font-display), sans-serif"
              >
                {node.label}
              </text>
              <text
                x={node.x + 14}
                y={node.y + 69}
                fill="var(--ink-muted)"
                fontSize="9.5"
                fontFamily="var(--font-mono-face), monospace"
              >
                {node.sublabel}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
