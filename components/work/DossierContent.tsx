"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, X } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { isSafeHref } from "@/lib/schema";
import { ProjectArtifactRenderer } from "./ProjectArtifactRenderer";

interface DossierContentProps {
  project: ProjectItem;
  nextProject: ProjectItem;
  isDrawer?: boolean;
  onClose?: () => void;
}

export function DossierContent({
  project,
  nextProject,
  isDrawer = false,
  onClose,
}: DossierContentProps) {
  const [mode, setMode] = useState<"preview" | "architecture">("preview");
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/work/${project.slug}`
        : `/work/${project.slug}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex min-h-full flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Sticky dossier top telemetry bar */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-5 py-3.5 backdrop-blur-md md:px-8">
        <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-medium tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
          {!isDrawer && (
            <>
              <Link
                href="/#work"
                className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <ArrowLeft size={12} strokeWidth={1.5} />
                <span>Back to Selected work</span>
              </Link>
              <span aria-hidden="true">|</span>
            </>
          )}
          <span>DOSSIER {project.index}</span>
          <span aria-hidden="true">·</span>
          <span>
            {project.kind === "ai-systems"
              ? "AI AND SYSTEMS"
              : project.kind === "commercial-web"
                ? "BUSINESS WEBSITES"
                : "ENGINEERING"}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">{project.status}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            suppressHydrationWarning
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[10px] tracking-[0.08em] text-[var(--ink-primary)] uppercase tabular-mono transition-colors hover:border-[var(--border-strong)]"
          >
            {copied ? (
              <>
                <Check size={11} strokeWidth={1.5} className="text-[var(--accent)]" />
                <span>COPIED</span>
              </>
            ) : (
              <>
                <Copy size={11} strokeWidth={1.25} />
                <span>COPY LINK</span>
              </>
            )}
          </button>

          {isDrawer && onClose && (
            <button
              type="button"
              suppressHydrationWarning
              onClick={onClose}
              aria-label="Close dossier drawer"
              className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] tracking-[0.08em] text-[var(--ink-primary)] uppercase tabular-mono transition-colors hover:border-[var(--accent)]"
            >
              <span>ESC / CLOSE</span>
              <X size={11} strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>

      {/* Main dossier manuscript */}
      <div className="mx-auto w-full max-w-[1160px] flex-1 space-y-12 px-5 py-10 md:space-y-14 md:px-8 md:py-14">
        {/* Title & Executive Summary */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-baseline gap-4">
            <span
              className="text-[clamp(2rem,4vw,3.25rem)] font-normal italic leading-none text-[var(--ink-muted)]"
              style={{ fontFamily: "var(--font-serif-face), Georgia, serif" }}
            >
              {project.index}
            </span>
            <h1
              className="font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
              style={{
                fontSize: "clamp(2rem, 4.2vw, 3.5rem)",
                lineHeight: 1.03,
              }}
            >
              {project.title}
            </h1>
            {project.legacyName && (
              <span className="text-[13px] text-[var(--ink-muted)] tabular-mono">
                {project.legacyName}
              </span>
            )}
          </div>

          <p className="max-w-[62ch] text-[16px] leading-[1.6] text-[var(--ink-secondary)] md:text-[18px]">
            {project.executiveSummary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[var(--ink-muted)] tabular-mono">
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span className="radar-only text-[var(--signal)]">
                {project.radarBand}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.liveUrl && isSafeHref(project.liveUrl) && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[var(--accent)] px-3 py-1.5 text-[11px] font-medium text-[var(--accent-ink)] transition-opacity hover:opacity-90"
                >
                  <span>Open live dashboard</span>
                  <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}

              {project.hasSchematic && (
                <div
                  role="group"
                  aria-label="Toggle artifact view"
                  className="inline-flex border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-[2px]"
                >
                  {(["preview", "architecture"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setMode(item)}
                      aria-pressed={mode === item}
                      className={`px-3 py-1 text-[10px] tracking-[0.08em] uppercase tabular-mono transition-colors ${
                        mode === item
                          ? "bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {item === "preview" ? "PREVIEW" : "ARCHITECTURE"}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Full-width interactive artifact */}
        <div>
          <ProjectArtifactRenderer
            project={project}
            mode={mode}
            aspectClass="aspect-[16/9]"
          />
        </div>

        {project.caseStudy ? (
          <section className="border-t border-[var(--border-hairline)] pt-10">
            <h2 className="mb-6 text-[11px] font-medium tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
              01 / Case study
            </h2>
            <dl className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {(
                [
                  { label: "Problem", text: project.caseStudy.problem },
                  { label: "What I built", text: project.caseStudy.whatIBuilt },
                  { label: "Key decision", text: project.caseStudy.keyDecision },
                  { label: "Result", text: project.caseStudy.result },
                  { label: "Limits", text: project.caseStudy.limits },
                ] as const
              ).map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-2 py-5 lg:grid-cols-12 lg:gap-6"
                >
                  <dt className="text-[12.5px] font-medium text-[var(--ink-primary)] lg:col-span-3">
                    {row.label}
                  </dt>
                  <dd className="max-w-[64ch] text-[15px] leading-[1.65] text-[var(--ink-secondary)] lg:col-span-9">
                    {row.text}
                  </dd>
                </div>
              ))}
            </dl>

            {project.collaborationNote && (
              <div className="mt-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
                <span className="mr-2 text-[10px] font-medium tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
                  Attribution:
                </span>
                {project.collaborationNote}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* 01 / Context & Problem */}
            <section className="grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="text-[11px] font-medium tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
                  01 / CONTEXT &amp; PROBLEM
                </h2>
              </div>
              <div className="space-y-4 lg:col-span-8">
                {project.contextProblem.map((para, idx) => (
                  <p
                    key={idx}
                    className="max-w-[62ch] text-[15px] leading-[1.68] text-[var(--ink-secondary)] md:text-[16px]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </section>

            {/* 02 / Architecture & Decisions */}
            <section className="grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="text-[11px] font-medium tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
                  02 / ARCHITECTURE &amp; DECISIONS
                </h2>
              </div>
              <div className="lg:col-span-8">
                <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                  {project.engineeringDecisions.map((decision, idx) => (
                    <li
                      key={idx}
                      className="grid grid-cols-12 gap-4 py-4 text-[15px] leading-[1.62] text-[var(--ink-secondary)]"
                    >
                      <span className="col-span-2 text-[11px] tracking-[0.09em] text-[var(--ink-muted)] tabular-mono sm:col-span-1">
                        0{idx + 1}
                      </span>
                      <span className="col-span-10 max-w-[62ch] sm:col-span-11">
                        {decision}
                      </span>
                    </li>
                  ))}
                </ol>

                {project.collaborationNote && (
                  <div className="mt-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
                    <span className="mr-2 text-[10px] font-medium tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
                      Attribution:
                    </span>
                    {project.collaborationNote}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* Technical Specifications */}
        <section className="grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[11px] font-medium tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
              03 / TECHNICAL SPECIFICATIONS
            </h2>
          </div>
          <div className="lg:col-span-8">
            <dl className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {project.specs.map((spec) => (
                <div
                  key={spec.key}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-mono sm:col-span-4">
                    {spec.key}
                  </dt>
                  <dd className="text-[14px] text-[var(--ink-primary)] sm:col-span-8">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 04 / Next Dossier */}
        <footer className="border-t border-[var(--border-hairline)] pt-10 pb-6">
          <div className="text-[11px] font-medium tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
            04 / NEXT DOSSIER
          </div>
          <Link
            href={`/work/${nextProject.slug}`}
            replace={isDrawer}
            scroll={!isDrawer}
            className="group mt-4 flex items-end justify-between gap-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 p-6 transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] md:p-8"
          >
            <div>
              <span
                className="text-[1.1rem] italic text-[var(--ink-muted)]"
                style={{ fontFamily: "var(--font-serif-face), Georgia, serif" }}
              >
                {nextProject.index}
              </span>
              <div
                className="mt-1 font-medium tracking-[-0.025em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]"
                style={{
                  fontSize: "clamp(1.6rem, 3.2vw, 2.5rem)",
                  lineHeight: 1.08,
                }}
              >
                {nextProject.title}
              </div>
              <p className="mt-1.5 text-[14px] text-[var(--ink-secondary)]">
                {nextProject.subtitle}
              </p>
            </div>
            <ArrowRight
              size={22}
              strokeWidth={1.25}
              className="shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[var(--accent)]"
            />
          </Link>
        </footer>
      </div>
    </div>
  );
}
