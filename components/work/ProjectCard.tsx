"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { MEDIA_ASSETS } from "@/data/media";
import { isSafeHref } from "@/lib/schema";
import { ProjectArtifactRenderer } from "./ProjectArtifactRenderer";

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
  compact?: boolean;
}

export function ProjectCard({
  project,
  className = "",
  compact = false,
}: ProjectCardProps) {
  const isClaro = project.slug === "claro";
  const isOmni = project.slug === "omniparser";
  const isRelief = project.slug === "reliefgrid-ai";
  const isZero = project.slug === "zero-variance-fin";

  const [viewMode, setViewMode] = useState<"preview" | "architecture">("preview");
  const [omniMode, setOmniMode] = useState<"screenshot" | "demo">("demo");
  const [reliefMode, setReliefMode] = useState<"screenshot" | "wireframe">(
    MEDIA_ASSETS.reliefgrid_ai.available ? "screenshot" : "wireframe"
  );

  const toggleBtnClass = (active: boolean) =>
    `whitespace-nowrap px-2.5 py-1 text-[11px] font-medium leading-none transition-colors ${
      active
        ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
        : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
    }`;

  return (
    <article
      id={`project-${project.slug}`}
      className={`flex h-full scroll-mt-24 flex-col justify-between border ${
        isClaro
          ? "border-[#23334E] bg-[#0A1324]"
          : "surface-transition border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
      } ${className}`}
    >
      <div>
        {/* Single clean executive header row */}
        <div
          className={`flex min-h-[58px] flex-wrap items-center justify-between gap-3 border-b px-5 py-3 md:px-6 ${
            isClaro ? "border-[#23334E] bg-[#0A1324]" : "border-[var(--border-hairline)]"
          }`}
        >
          <div className="flex min-w-0 flex-wrap items-baseline gap-2.5">
            <h3
              className="min-w-0 truncate font-medium tracking-[-0.022em] text-[var(--ink-primary)]"
              style={{
                fontSize: compact
                  ? "clamp(1.1rem, 1.4vw, 1.3rem)"
                  : "clamp(1.2rem, 1.65vw, 1.5rem)",
                lineHeight: 1.2,
              }}
            >
              <Link
                href={`/work/${project.slug}`}
                scroll={false}
                className="transition-colors hover:text-[var(--accent)]"
              >
                {project.title}
              </Link>
            </h3>

            {project.legacyName && (
              <span className="shrink-0 text-[11px] text-[var(--ink-muted)] tabular-mono">
                {project.legacyName}
              </span>
            )}

            {project.status === "Concept" && (
              <span className="shrink-0 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10.5px] font-medium tracking-[0.02em] text-[var(--ink-secondary)]">
                Concept
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {isClaro && (
              <button
                type="button"
                suppressHydrationWarning
                onClick={() =>
                  setViewMode((prev) =>
                    prev === "architecture" ? "preview" : "architecture"
                  )
                }
                aria-pressed={viewMode === "architecture"}
                className={`whitespace-nowrap border px-2.5 py-1.5 text-[11px] font-medium leading-none transition-colors ${
                  viewMode === "architecture"
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[#23334E] bg-[#111D33] text-[#C5D0DF] hover:border-[#395074] hover:text-[#F3F5F4]"
                }`}
              >
                {viewMode === "architecture" ? "Map preview" : "Flow"}
              </button>
            )}

            {isOmni && (
              <div
                role="group"
                aria-label="OmniParser view mode"
                className="inline-flex border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-[2px]"
              >
                {(
                  [
                    { id: "demo", label: "Demo" },
                    { id: "screenshot", label: "Shot" },
                  ] as const
                ).map((item) => {
                  const active = omniMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setOmniMode(item.id)}
                      aria-pressed={active}
                      className={toggleBtnClass(active)}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}

            {isRelief && (
              <div
                role="group"
                aria-label="ReliefGrid-AI view mode"
                className="inline-flex border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-[2px]"
              >
                {(
                  [
                    { id: "screenshot", label: "Shot" },
                    { id: "wireframe", label: "Map" },
                  ] as const
                ).map((item) => {
                  const active = reliefMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setReliefMode(item.id)}
                      aria-pressed={active}
                      className={toggleBtnClass(active)}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}

            {project.liveUrl && isSafeHref(project.liveUrl) && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap px-2 py-1 text-[12px] font-medium text-[var(--accent)] transition-opacity hover:opacity-85"
              >
                <span>Open live dashboard</span>
                <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
              </a>
            )}

            {!(isOmni || isRelief || isZero) && (
              <Link
                href={`/work/${project.slug}`}
                scroll={false}
                className="inline-flex items-center gap-1 whitespace-nowrap px-2 py-1 text-[12px] font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                <span>Case Study</span>
                <ArrowUpRight size={13} strokeWidth={1.5} />
              </Link>
            )}
          </div>
        </div>

        {/* Plain one-line summary directly under the Claro heading */}
        {isClaro && (
          <div className="border-b border-[#23334E] bg-[#0A1324] px-5 py-3 md:px-6">
            <p className="max-w-[70ch] text-[14.5px] leading-[1.55] text-[#C5D0DF]">
              {project.executiveSummary}
            </p>
          </div>
        )}

        {/* Artifact stage kept strictly at natural aspect ratio */}
        <div className="p-4 md:p-5">
          <ProjectArtifactRenderer
            project={project}
            mode={viewMode}
            omniMode={isOmni ? omniMode : undefined}
            reliefMode={isRelief ? reliefMode : undefined}
          />
        </div>
      </div>

      {/* Compact editorial footer on Ground cards (OmniParser, ReliefGrid-AI, Financial Statement Generator) */}
      {(isOmni || isRelief || isZero) && (
        <div className="flex flex-1 flex-col justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 md:px-6">
          <div className="space-y-1.5">
            <p className="max-w-[68ch] text-[13.5px] leading-[1.55] text-[var(--ink-secondary)]">
              {project.executiveSummary}
            </p>
            {isRelief && (
              <p className="text-[12px] font-medium text-[var(--accent)]">
                Regional round · Alibaba Cloud AI Hackathon Pakistan 2026
              </p>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
            <ul className="flex flex-wrap items-center gap-1.5" aria-label={`${project.title} technologies`}>
              {project.tags.slice(0, 5).map((tag) => (
                <li
                  key={tag}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <Link
              href={`/work/${project.slug}`}
              scroll={false}
              className="inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
            >
              <span>Case Study</span>
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </article>
  );
}
