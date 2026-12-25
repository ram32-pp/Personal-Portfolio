"use client";

import { m } from "motion/react";
import { FileText } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { isSafeHref } from "@/lib/schema";
import { HairlineButton } from "@/components/ui/HairlineButton";
import { OrbitalTrackSvg } from "./OrbitalTrackSvg";
import { MagneticCtaButton } from "./MagneticCtaButton";
import { HeroAnchorStrip } from "./HeroAnchorStrip";
import { HeroRadarLens } from "./HeroRadarLens";

const EASE_APERTURE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface HeroProps {
  hasOpticalImage?: boolean;
  hasRadarImage?: boolean;
  opticalSrc?: string;
  radarSrc?: string;
}

export function Hero({
  hasOpticalImage = false,
  hasRadarImage = false,
  opticalSrc,
  radarSrc,
}: HeroProps) {
  const cvReady = isSafeHref(SITE_PROFILE.cvPdfPath);

  return (
    <section
      id="overview"
      aria-label="Introduction"
      className="orbit-band relative flex min-h-[100svh] scroll-mt-16 flex-col justify-between overflow-x-clip border-b border-[var(--border-hairline)] pt-[58px]"
    >
      <OrbitalTrackSvg />

      {/* 2-column editorial + interactive radar lens hero */}
      <div className="nav-gutter-pad relative z-10 flex w-full flex-1">
        <div className="mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-center gap-8 px-6 pt-4 pb-8 md:px-10 md:pt-5 md:pb-10 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-6 xl:gap-12 xl:px-14">
        <div className="min-w-0 lg:col-span-6">
          <m.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_APERTURE }}
            className="mb-3.5 text-[12px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase"
          >
            {SITE_PROFILE.roleTitle}
          </m.p>

          <h1
            className="text-balance text-[var(--ink-primary)]"
            style={{
              fontSize: "clamp(2.15rem, 3.6vw, 3.65rem)",
              fontWeight: 500,
              lineHeight: 1.03,
              letterSpacing: "-0.035em",
            }}
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <m.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.72, ease: EASE_APERTURE, delay: 0.04 }}
              >
                I turn satellite data and messy documents into working software.
              </m.span>
            </span>
          </h1>

          {/* Concise subheadline */}
          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, ease: EASE_APERTURE, delay: 0.24 }}
            className="mt-5 max-w-[50ch] text-[15.5px] leading-[1.6] tracking-[-0.005em] text-[var(--ink-secondary)] md:mt-6 md:text-[16.5px]"
          >
            AI engineer and Space Science student in Karachi. I build satellite
            monitoring tools, automation that cuts manual data entry, and fast
            websites for businesses.
          </m.p>

          {/* Clean primary action row */}
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: EASE_APERTURE, delay: 0.34 }}
            className="mt-7 flex flex-wrap items-center gap-3 md:mt-8"
          >
            <MagneticCtaButton />

            <HairlineButton href="#contact" variant="hairline" className="rounded-[4px]">
              Start a project
            </HairlineButton>

            <a
              href={cvReady ? SITE_PROFILE.cvPdfPath : "#contact"}
              target={cvReady ? "_blank" : undefined}
              rel={cvReady ? "noopener noreferrer" : undefined}
              title={
                cvReady
                  ? SITE_PROFILE.cvMetaNote
                  : "Request latest resume PDF via contact"
              }
              className="editorial-link ml-1 inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.02em] text-[var(--ink-secondary)]"
            >
              <FileText size={13} strokeWidth={1.4} />
              <span>Download resume</span>
            </a>
          </m.div>
        </div>

        {/* Interactive Optical/Radar base-layer lens */}
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, ease: EASE_APERTURE, delay: 0.16 }}
          className="relative min-w-0 lg:col-span-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, rgba(79, 209, 197, 0.09) 0%, rgba(16, 36, 62, 0.16) 44%, transparent 74%)",
            }}
          />
          <HeroRadarLens
            hasOpticalImage={hasOpticalImage}
            hasRadarImage={hasRadarImage}
            opticalSrc={opticalSrc}
            radarSrc={radarSrc}
          />
        </m.div>
        </div>
      </div>

      {/* Quiet bottom featured-work anchor strip */}
      <HeroAnchorStrip />
    </section>
  );
}
