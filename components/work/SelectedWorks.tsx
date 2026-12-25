"use client";

import { m, AnimatePresence } from "motion/react";
import {
  COMMERCIAL_PROJECTS,
  FLAGSHIP_PROJECT,
  LAB_PROJECT,
  OMNIPARSER_PROJECT,
  RELIEFGRID_PROJECT,
  ZERO_VARIANCE_PROJECT,
} from "@/data/projects";
import { useSpectrum } from "@/components/system/SpectrumProvider";
import { HorizonEdge } from "@/components/layout/HorizonEdge";
import { OrbitalArcsSvg } from "@/components/layout/OrbitalArcsSvg";
import { LensSwitcher } from "./LensSwitcher";
import { ProjectCard } from "./ProjectCard";
import { CommercialTable } from "./CommercialTable";

export function SelectedWorks() {
  const { activeLens } = useSpectrum();
  const showClaroInOrbit = activeLens === "all" || activeLens === "ai-systems";

  return (
    <section
      id="work"
      aria-labelledby="selected-works-heading"
      className="relative z-10 scroll-mt-20"
    >
      {/* Orbit band: Selected work heading + filter + Claro flagship */}
      <div className="orbit-band nav-gutter-pad relative overflow-x-clip bg-[#0A1324] pt-16 pb-10 md:pt-20 md:pb-12">
        <OrbitalArcsSvg variant="orbit-claro" />
        <div className="relative z-[2] mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12 xl:px-14">
          <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[var(--border-hairline)] pb-6 sm:flex-row sm:items-end md:mb-12">
            <h2
              id="selected-works-heading"
              className="font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                lineHeight: 1.08,
              }}
            >
              Selected work
            </h2>

            <LensSwitcher />
          </div>

          {showClaroInOrbit && (
            <m.div
              key="orbit-claro"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={FLAGSHIP_PROJECT} />
            </m.div>
          )}
        </div>
      </div>

      {/* Single navy-to-light horizon edge descending from orbit to ground */}
      <HorizonEdge />

      {/* Ground band: products, systems, and business websites */}
      <div className="ground-band surface-transition nav-gutter-pad relative overflow-x-clip border-b border-[var(--border-hairline)] pt-12 pb-20 md:pt-14 md:pb-24">
        <OrbitalArcsSvg variant="ground-a" />
        <div className="relative z-[2] mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12 xl:px-14">
          <AnimatePresence mode="wait" initial={false}>
            {activeLens === "all" && (
              <m.div
                key="lens-all"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-10 lg:space-y-12"
              >
                {/* Row 2: equal 50/50 split for identical 16/10 media height & aligned descriptions */}
                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-8">
                  <ProjectCard project={OMNIPARSER_PROJECT} />
                  <ProjectCard project={RELIEFGRID_PROJECT} />
                </div>

                {/* Row 3: Financial Statement Generator */}
                <ProjectCard project={ZERO_VARIANCE_PROJECT} />

                {/* Row 4: More work + Engineering tables */}
                <div className="pt-4">
                  <CommercialTable
                    projects={COMMERCIAL_PROJECTS}
                    labProject={LAB_PROJECT}
                  />
                </div>
              </m.div>
            )}

            {activeLens === "ai-systems" && (
              <m.div
                key="lens-ai"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-10 lg:space-y-12"
              >
                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-8">
                  <ProjectCard project={OMNIPARSER_PROJECT} />
                  <ProjectCard project={RELIEFGRID_PROJECT} />
                </div>
                <ProjectCard project={ZERO_VARIANCE_PROJECT} />
                <ProjectCard project={LAB_PROJECT} />
              </m.div>
            )}

            {activeLens === "commercial-web" && (
              <m.div
                key="lens-web"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-10 lg:space-y-12"
              >
                <ProjectCard project={COMMERCIAL_PROJECTS[0]} />

                <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:gap-8">
                  {COMMERCIAL_PROJECTS.slice(1).map((project) => (
                    <ProjectCard key={project.slug} project={project} compact />
                  ))}
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
