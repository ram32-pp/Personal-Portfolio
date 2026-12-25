"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CAPABILITY_SPECS } from "@/data/profile";
import { OrbitalArcsSvg } from "@/components/layout/OrbitalArcsSvg";

export function CapabilitiesSpec() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = CAPABILITY_SPECS[selectedIndex] ?? CAPABILITY_SPECS[0];

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const last = CAPABILITY_SPECS.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = idx === last ? 0 : idx + 1;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = idx === 0 ? last : idx - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    }
    if (next !== null) {
      event.preventDefault();
      setSelectedIndex(next);
    }
  };

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="ground-band surface-transition nav-gutter-pad relative z-10 scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-20 md:py-24"
    >
      <OrbitalArcsSvg variant="ground-b" />
      <div className="relative z-[2] mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12 xl:px-14">
        <div className="mb-10 border-b border-[var(--border-hairline)] pb-6">
          <h2
            id="capabilities-heading"
            className="font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              lineHeight: 1.08,
            }}
          >
            Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Interactive selector tabs */}
          <div
            role="tablist"
            aria-label="Engineering capabilities"
            className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] lg:col-span-5"
          >
            {CAPABILITY_SPECS.map((spec, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={spec.index}
                  id={`cap-tab-${spec.index}`}
                  type="button"
                  role="tab"
                  suppressHydrationWarning
                  aria-selected={isSelected}
                  aria-controls={`cap-panel-${spec.index}`}
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`group flex w-full items-center justify-between gap-4 px-3 py-6 text-left transition-colors lg:px-4 ${
                    isSelected
                      ? "bg-[var(--accent-soft)] text-[var(--ink-primary)]"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]/70 hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span className="flex min-w-0 items-baseline gap-3.5">
                    <span
                      className={`shrink-0 text-[12px] tabular-mono ${
                        isSelected
                          ? "font-medium text-[var(--accent)]"
                          : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {spec.index}
                    </span>
                    <span className="text-[17px] font-medium leading-[1.3] tracking-[-0.02em] sm:text-[18.5px]">
                      {spec.title}
                    </span>
                  </span>

                  <ArrowRight
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-150 ${
                      isSelected
                        ? "translate-x-0.5 text-[var(--accent)]"
                        : "text-[var(--ink-muted)] opacity-50 group-hover:translate-x-0.5 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={active.index}
                id={`cap-panel-${active.index}`}
                role="tabpanel"
                aria-labelledby={`cap-tab-${active.index}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8"
              >
                <div className="space-y-6">
                  <div>
                    <p className="text-[12px] font-medium text-[var(--accent)] tabular-mono">
                      {active.index}
                    </p>
                    <h3 className="mt-1.5 text-[22px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[26px]">
                      {active.title}
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-[15.5px] leading-[1.65] text-[var(--ink-secondary)]">
                      {active.summary}
                    </p>
                  </div>

                  <dl className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[var(--ink-muted)] sm:col-span-4">
                        Ideal for
                      </dt>
                      <dd className="text-[14px] text-[var(--ink-primary)] sm:col-span-8">
                        {active.idealFor}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[var(--ink-muted)] sm:col-span-4">
                        Deliverable
                      </dt>
                      <dd className="text-[14px] text-[var(--ink-primary)] sm:col-span-8">
                        {active.deliverable}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[var(--ink-muted)] sm:col-span-4">
                        Tools
                      </dt>
                      <dd className="text-[13.5px] leading-[1.55] text-[var(--ink-secondary)] sm:col-span-8">
                        {active.stack}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[var(--ink-muted)] sm:col-span-4">
                        Relevant projects
                      </dt>
                      <dd className="flex flex-wrap gap-x-4 gap-y-1.5 sm:col-span-8">
                        {active.relevantProjects.map((proj) => (
                          <Link
                            key={proj.slug}
                            href={`/work/${proj.slug}`}
                            scroll={false}
                            className="editorial-link text-[13.5px] font-medium text-[var(--accent)]"
                          >
                            {proj.label}
                          </Link>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6">
                  <Link
                    href="#contact"
                    className="editorial-link inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--ink-primary)]"
                  >
                    <span>Start a conversation about this scope</span>
                    <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
