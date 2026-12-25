"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { MEDIA_ASSETS, type MediaAssetKey } from "@/data/media";
import { useSpectrum } from "@/components/system/SpectrumProvider";

interface AnchorItem {
  slug: string;
  label: string;
  mediaKey?: MediaAssetKey;
}

const HERO_ANCHORS: AnchorItem[] = [
  { slug: "claro", label: "Claro", mediaKey: "claro_insar" },
  { slug: "omniparser", label: "OmniParser", mediaKey: "omniparser" },
  { slug: "reliefgrid-ai", label: "ReliefGrid-AI", mediaKey: "reliefgrid_ai" },
  { slug: "zero-variance-fin", label: "Financial Statement Generator" },
];

/**
 * Quiet monochrome single-hairline featured-work anchor strip pinned to the
 * bottom edge of the hero viewport. Zero extra labels, counts, or descriptions.
 */
export function HeroAnchorStrip() {
  const { setActiveLens } = useSpectrum();
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const handleJump = (slug: string) => {
    setActiveLens("all");
    window.requestAnimationFrame(() => {
      const target =
        document.getElementById(`project-${slug}`) ||
        document.getElementById("work");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <div className="nav-gutter-pad relative z-10 w-full border-t border-[var(--border-hairline)]/85">
      <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center gap-x-5 gap-y-1.5 px-6 py-3 md:gap-x-7 md:px-10 lg:px-12 xl:px-14">
        {HERO_ANCHORS.map((item, idx) => {
          const media = item.mediaKey ? MEDIA_ASSETS[item.mediaKey] : undefined;
          const canPreview = Boolean(media?.available);
          const isHovered = hoveredSlug === item.slug;

          return (
            <div key={item.slug} className="relative flex items-center gap-5 md:gap-7">
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => handleJump(item.slug)}
                onPointerEnter={() => setHoveredSlug(item.slug)}
                onPointerLeave={() => setHoveredSlug((prev) => (prev === item.slug ? null : prev))}
                onFocus={() => setHoveredSlug(item.slug)}
                onBlur={() => setHoveredSlug((prev) => (prev === item.slug ? null : prev))}
                className="group relative inline-flex items-center gap-2 whitespace-nowrap text-[12px] font-medium tracking-[0.01em] text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
              >
                <span
                  aria-hidden="true"
                  className={`h-[4.5px] w-[4.5px] rounded-full transition-all duration-150 ${
                    isHovered
                      ? "scale-110 bg-[var(--accent)] opacity-100"
                      : "scale-75 bg-[var(--border-strong)] opacity-55"
                  }`}
                />
                <span>{item.label}</span>
              </button>

              {/* Tiny floating monochrome-framed hover preview thumbnail */}
              <AnimatePresence>
                {isHovered && canPreview && media && (
                  <m.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-full left-0 z-30 mb-3 hidden h-[72px] w-[124px] overflow-hidden rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.28)] sm:block"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- matches SafeMediaFrame pattern for percent-encoded /media/* paths */}
                    <img
                      src={media.src}
                      alt=""
                      loading="eager"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="h-full w-full object-cover object-center"
                    />
                  </m.div>
                )}
              </AnimatePresence>

              {idx < HERO_ANCHORS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="text-[var(--border-strong)] opacity-60 select-none"
                >
                  ·
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
