"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Eye, EyeOff } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { MEDIA_ASSETS, SLUG_TO_MEDIA_KEY } from "@/data/media";
import { isSafeHref } from "@/lib/schema";
import { SafeMediaFrame } from "@/components/system/SafeMediaFrame";
import { CommercialPlate, LabCodePlate } from "./CommercialPlate";

interface CommercialTableProps {
  projects: ProjectItem[];
  labProject?: ProjectItem;
}

const SHORT_SUMMARIES: Record<string, string> = {
  "apex-launch": "Interactive 3D hardware storefront",
  "atelier-restaurant": "Hospitality & reservation site",
  "elara-properties": "Architectural real estate showcase",
  "turphene-interiors": "Interior design studio portfolio",
  "al-faraz-furniture": "Commercial furniture catalog",
  "spectral-hubble-calc": "C++ spectral & redshift utility",
};

function MissingPreviewPlate({
  project,
}: {
  project: ProjectItem;
}) {
  return (
    <div className="relative h-full w-full">
      {project.plateVariant ? (
        <CommercialPlate variant={project.plateVariant} compact />
      ) : (
        <LabCodePlate />
      )}
      <div className="pointer-events-none absolute inset-x-2 bottom-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)]/92 px-2 py-1 text-[10px] font-medium text-[var(--ink-primary)] tabular-mono">
        Preview image missing — add /public/media/{project.slug}.webp
      </div>
    </div>
  );
}

function ProjectPreviewContent({ project }: { project: ProjectItem }) {
  if (project.slug === "spectral-hubble-calc") {
    return (
      <div className="h-full w-full overflow-hidden bg-[var(--bg-surface)]">
        <LabCodePlate />
      </div>
    );
  }

  const mediaKey = SLUG_TO_MEDIA_KEY[project.slug];
  const media = mediaKey ? MEDIA_ASSETS[mediaKey] : undefined;

  if (!media?.available) {
    return <MissingPreviewPlate project={project} />;
  }

  return (
    <SafeMediaFrame
      key={media.src}
      poster={media.src}
      alt={media.alt}
      preferFallback={false}
      priority="high"
      radarCalibrate={media.radarCalibrate}
      objectPosition={media.position ?? "top"}
      hoverZoom
      lightboxMeta={{
        title: media.title,
        year: media.year,
        category: media.category,
        caption: media.caption,
      }}
      className="h-full w-full"
      fallback={<MissingPreviewPlate project={project} />}
    />
  );
}

export function CommercialTable({ projects, labProject }: CommercialTableProps) {
  const [hovered, setHovered] = useState<ProjectItem | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [pointerFine, setPointerFine] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const sync = () => setPointerFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const positionPreviewAtClientY = (clientY: number) => {
    if (!pointerFine || !previewRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const previewW = 280;
    const previewH = 175;
    const rightSideX = Math.min(
      window.innerWidth - previewW - 20,
      Math.max(rect.left + rect.width * 0.62, rect.right - previewW - 32)
    );
    const centeredY = Math.min(
      window.innerHeight - previewH - 20,
      Math.max(84, clientY - previewH / 2)
    );
    previewRef.current.style.transform = `translate3d(${rightSideX}px, ${centeredY}px, 0)`;
  };

  const handleRowActivate = (
    project: ProjectItem,
    event: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>
  ) => {
    setHovered(project);
    const elRect = event.currentTarget.getBoundingClientRect();
    positionPreviewAtClientY(elRect.top + elRect.height / 2);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!hovered) return;
    positionPreviewAtClientY(event.clientY);
  };

  const toggleExpanded = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  const renderRow = (project: ProjectItem) => {
    const isExpanded = expandedSlug === project.slug;
    const liveHref =
      project.liveUrl && isSafeHref(project.liveUrl) ? project.liveUrl : null;
    const linkHref = liveHref ?? `/work/${project.slug}`;
    const isExternal = Boolean(liveHref);

    return (
      <div key={project.slug} className="group">
        <div
          onMouseEnter={(e) => handleRowActivate(project, e)}
          className="flex items-center justify-between gap-3 px-2 py-4 transition-colors hover:bg-[var(--bg-surface)]/70 md:grid md:grid-cols-12 md:px-3"
        >
          <Link
            href={linkHref}
            scroll={isExternal ? undefined : false}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            onFocus={(e) => handleRowActivate(project, e)}
            onBlur={() => setHovered(null)}
            className="flex min-w-0 flex-1 flex-col gap-1 md:col-span-10 md:grid md:grid-cols-10 md:items-center md:gap-4"
          >
            <span className="flex flex-wrap items-center gap-2 text-[15.5px] font-medium tracking-[-0.015em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)] md:col-span-4">
              <span>{project.title}</span>
              {project.status === "Concept" && (
                <span className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-medium tracking-[0.02em] text-[var(--ink-muted)]">
                  Concept
                </span>
              )}
            </span>
            <span className="text-[13.5px] text-[var(--ink-secondary)] md:col-span-6 md:text-[14px]">
              {SHORT_SUMMARIES[project.slug] ?? project.subtitle}
            </span>
          </Link>

          <div className="flex shrink-0 items-center justify-end gap-2 md:col-span-2">
            {/* Tap-to-preview toggle visible on touch screens and small viewports */}
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => toggleExpanded(project.slug)}
              aria-expanded={isExpanded}
              aria-label={`${isExpanded ? "Hide" : "Show"} preview for ${project.title}`}
              className={`inline-flex items-center gap-1 border px-2 py-1 text-[11px] font-medium transition-colors lg:hidden ${
                isExpanded
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {isExpanded ? (
                <>
                  <EyeOff size={12} strokeWidth={1.6} aria-hidden="true" />
                  <span>Hide</span>
                </>
              ) : (
                <>
                  <Eye size={12} strokeWidth={1.6} aria-hidden="true" />
                  <span>Preview</span>
                </>
              )}
            </button>

            <Link
              href={linkHref}
              scroll={isExternal ? undefined : false}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              aria-label={`Open ${project.title}`}
              className="flex shrink-0 justify-end p-1 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
            >
              <ArrowUpRight size={15} strokeWidth={1.35} />
            </Link>
          </div>
        </div>

        {/* Inline expandable preview for touch / mobile viewports */}
        {isExpanded && (
          <div className="px-2 pb-4 md:px-3 lg:hidden">
            <div className="relative aspect-[16/10] w-full max-w-[460px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
              <ProjectPreviewContent project={project} />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHovered(null)}
      className="relative space-y-10"
    >
      {/* More work */}
      <div>
        <h3 className="mb-3 text-[13px] font-medium text-[var(--ink-muted)]">
          More work
        </h3>

        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {projects.map(renderRow)}
        </div>
      </div>

      {/* Engineering */}
      {labProject && (
        <div>
          <h3 className="mb-3 text-[13px] font-medium text-[var(--ink-muted)]">
            Engineering
          </h3>

          <div className="border-t border-b border-[var(--border-hairline)]">
            {renderRow(labProject)}
          </div>
        </div>
      )}

      {/* Right-anchored floating preview card for desktop hover/focus */}
      {pointerFine && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-30 aspect-[16/10] w-[280px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-xl transition-opacity duration-150 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
          style={{
            willChange: "transform, opacity",
          }}
        >
          {hovered && <ProjectPreviewContent project={hovered} />}
        </div>
      )}
    </div>
  );
}
