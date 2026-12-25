"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { m } from "motion/react";
import { ChevronRight, Pin, PinOff } from "lucide-react";
import type { LensCategory } from "@/types/portfolio";
import { useSpectrum } from "@/components/system/SpectrumProvider";
import { VERNIER_NAV_ITEMS } from "./navConfig";
import { IdentityOrbIsland, RadarCornerTicks } from "./IdentityOrbIsland";
import { VernierScrollTrack } from "./VernierScrollTrack";
import { WorkLensPopover } from "./WorkLensPopover";
import { ChronometerIsland } from "./ChronometerIsland";
import { MobileBottomBar } from "./MobileBottomBar";

interface FloatingVernierNavProps {
  isPinned: boolean;
  onTogglePin: () => void;
}

/**
 * Floating Vernier Instrument Spine (desktop >= 1024px) composed of 3 detached
 * sculpted glass islands + mobile-only floating left arrow drawer (< 1024px).
 */
export function FloatingVernierNav({
  isPinned,
  onTogglePin,
}: FloatingVernierNavProps) {
  const { activeLens, setActiveLens, paletteOpen } = useSpectrum();
  const [activeSection, setActiveSection] = useState("overview");
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [workPopoverOpen, setWorkPopoverOpen] = useState(false);

  const spineRef = useRef<HTMLDivElement>(null);
  const island2Ref = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);
  const workRowRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const iconRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const expanded = isPinned || isHovered || hasFocusWithin;

  // Detect fine pointer and reduced-motion preferences
  useEffect(() => {
    const fpMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const rmMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setFinePointer(fpMq.matches);
      setReducedMotion(rmMq.matches);
    };
    sync();
    fpMq.addEventListener("change", sync);
    rmMq.addEventListener("change", sync);
    return () => {
      fpMq.removeEventListener("change", sync);
      rmMq.removeEventListener("change", sync);
    };
  }, []);

  // Adaptive frosted luminance switching: toggle data-over-orbit directly on each
  // floating island DOM node depending on whether its midpoint sits over .orbit-band.
  useEffect(() => {
    let rafId: number | null = null;

    const updateLuminance = () => {
      rafId = null;
      const spine = spineRef.current;
      if (!spine) return;
      const islands = spine.querySelectorAll<HTMLElement>("[data-nav-island]");
      const orbitBands = document.querySelectorAll<HTMLElement>(".orbit-band");
      if (orbitBands.length === 0) {
        islands.forEach((island) => island.setAttribute("data-over-orbit", "false"));
        return;
      }

      const orbitRanges: { top: number; bottom: number }[] = [];
      orbitBands.forEach((band) => {
        const r = band.getBoundingClientRect();
        if (r.height > 0) {
          orbitRanges.push({ top: r.top, bottom: r.bottom });
        }
      });

      islands.forEach((island) => {
        const r = island.getBoundingClientRect();
        const midY = r.top + r.height / 2;
        const overOrbit = orbitRanges.some(
          (range) => midY >= range.top && midY <= range.bottom
        );
        island.setAttribute("data-over-orbit", overOrbit ? "true" : "false");
      });
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateLuminance);
      }
    };

    updateLuminance();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Scroll-spy using IntersectionObserver ("-18% 0px -62% 0px")
  useEffect(() => {
    const sectionIds = VERNIER_NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibleMap = new Map<string, boolean>();

    const pickActive = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      if (window.scrollY < 120) {
        setActiveSection("overview");
        return;
      }

      for (const id of sectionIds) {
        if (visibleMap.get(id)) {
          setActiveSection(id);
          return;
        }
      }

      const triggerY = window.innerHeight * 0.28;
      let fallback = "overview";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          fallback = id;
        }
      }
      setActiveSection(fallback);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry.isIntersecting);
        }
        pickActive();
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", pickActive, { passive: true });
    pickActive();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pickActive);
    };
  }, []);

  const clearHoverCloseTimer = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const schedulePopoverClose = useCallback(() => {
    clearHoverCloseTimer();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setWorkPopoverOpen(false);
    }, 120);
  }, [clearHoverCloseTimer]);

  useEffect(() => () => clearHoverCloseTimer(), [clearHoverCloseTimer]);

  // Close Work popover on Escape or outside pointerdown
  useEffect(() => {
    if (!workPopoverOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setWorkPopoverOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        workRowRef.current &&
        !workRowRef.current.contains(event.target as Node)
      ) {
        setWorkPopoverOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [workPopoverOpen]);

  const scrollToSection = useCallback((id: string) => {
    if (id === "overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("overview");
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  }, []);

  // Global 1–4 quick navigation hotkeys (ignored inside inputs / modifiers / palette open)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        paletteOpen ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        target?.isContentEditable
      ) {
        return;
      }
      const match = VERNIER_NAV_ITEMS.find((item) => item.hotkey === event.key);
      if (!match) return;
      event.preventDefault();
      setWorkPopoverOpen(false);
      scrollToSection(match.id);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, scrollToSection]);

  const handleNavigate = useCallback(
    (id: string, event: React.MouseEvent<HTMLAnchorElement>) => {
      clearHoverCloseTimer();
      setWorkPopoverOpen(false);
      const target = document.getElementById(id);
      if (id === "overview" && target) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActiveSection("overview");
        return;
      }
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(id);
      }
    },
    [clearHoverCloseTimer]
  );

  const handleSelectLens = useCallback(
    (lens: LensCategory) => {
      setActiveLens(lens);
      clearHoverCloseTimer();
      setWorkPopoverOpen(false);
      const workEl = document.getElementById("work");
      if (workEl) {
        workEl.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection("work");
      }
    },
    [clearHoverCloseTimer, setActiveLens]
  );

  // Cursor-tracking 1px rim sheen along Island 2 vertical edge
  const handleIsland2PointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!finePointer || !island2Ref.current) return;
    const rect = island2Ref.current.getBoundingClientRect();
    const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    island2Ref.current.style.setProperty("--nav-pointer-y", `${y.toFixed(1)}px`);
  };

  // Subtle clamped ±2.2px mechanical magnetism for nav row icons
  const handleRowPointerMove = (
    id: string,
    event: React.PointerEvent<HTMLElement>
  ) => {
    if (!finePointer || reducedMotion) return;
    const iconEl = iconRefs.current[id];
    if (!iconEl) return;
    const rect = iconEl.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.14;
    const clamp = (v: number) => Math.max(-2.2, Math.min(2.2, v));
    iconEl.style.transform = `translate3d(${clamp(dx).toFixed(2)}px, ${clamp(dy).toFixed(2)}px, 0)`;
  };

  const resetRowIcon = (id: string) => {
    const iconEl = iconRefs.current[id];
    if (iconEl) {
      iconEl.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const handleSpineBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (
      spineRef.current &&
      !spineRef.current.contains(event.relatedTarget as Node | null)
    ) {
      setHasFocusWithin(false);
    }
  };

  return (
    <>
      {/* Desktop Floating Vernier Instrument Spine (3 detached islands) */}
      <aside
        ref={spineRef}
        aria-label="Primary site navigation"
        onPointerEnter={() => {
          if (finePointer) setIsHovered(true);
        }}
        onPointerLeave={() => {
          setIsHovered(false);
          schedulePopoverClose();
        }}
        onFocusCapture={() => setHasFocusWithin(true)}
        onBlurCapture={handleSpineBlur}
        className="fixed top-1/2 left-[20px] z-40 hidden -translate-y-1/2 flex-col items-start gap-2.5 lg:flex"
      >
        {/* Island 1: RM Identity Orb with Live Orbital Scroll Progress Ring */}
        <IdentityOrbIsland
          expanded={expanded}
          onNavigateTop={(e) => handleNavigate("overview", e)}
        />

        {/* Island 2: Primary Instrument Nav Dock + Interactive Vernier Track */}
        <div
          ref={island2Ref}
          data-nav-island="dock"
          onPointerMove={handleIsland2PointerMove}
          onPointerEnter={() => {
            if (sheenRef.current && finePointer) {
              sheenRef.current.style.opacity = "0.55";
            }
          }}
          onPointerLeave={() => {
            if (sheenRef.current) {
              sheenRef.current.style.opacity = "0";
            }
          }}
          className={`vernier-island relative flex flex-col overflow-visible rounded-[16px] py-2.5 ${
            expanded ? "w-[204px] pl-1.5 pr-[24px]" : "w-[56px] pl-1.5 pr-2"
          }`}
        >
          <RadarCornerTicks />

          {/* Cursor-tracking 1px left rim sheen */}
          <span
            ref={sheenRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="vernier-rim-sheen pointer-events-none absolute inset-y-2 left-0 w-[2px] rounded-full"
          />

          <nav aria-label="Primary sections" className="relative flex flex-col gap-1.5">
            {VERNIER_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const Icon = item.Icon;

              if (item.hasWorkMenu) {
                return (
                  <div
                    key={item.id}
                    ref={workRowRef}
                    className="relative"
                    onPointerEnter={() => {
                      if (finePointer) {
                        clearHoverCloseTimer();
                        setWorkPopoverOpen(true);
                      }
                    }}
                    onPointerLeave={() => {
                      if (finePointer) schedulePopoverClose();
                    }}
                    onPointerMove={(e) => handleRowPointerMove(item.id, e)}
                  >
                    <div
                      className={`relative flex h-[40px] items-center rounded-[10px] transition-colors ${
                        isActive
                          ? "text-[var(--ink-primary)]"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {isActive && (
                        <m.span
                          layoutId="vernier-active-prism"
                          transition={{
                            duration: 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="vernier-prism pointer-events-none absolute inset-0 rounded-[10px]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-2 left-0 w-[2.5px] rounded-full bg-[var(--accent)]"
                          />
                        </m.span>
                      )}

                      <Link
                        href={`/#${item.id}`}
                        onClick={(e) => handleNavigate(item.id, e)}
                        onPointerLeave={() => resetRowIcon(item.id)}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={!expanded ? `${item.label} (${item.hotkey})` : undefined}
                        title={!expanded ? `${item.label} (${item.hotkey})` : undefined}
                        className={`relative z-10 flex h-full flex-1 items-center overflow-hidden rounded-[10px] whitespace-nowrap ${
                          isActive ? "font-medium" : "font-normal"
                        } ${expanded ? "px-2.5" : "justify-center px-0"}`}
                      >
                        <span
                          ref={(el) => {
                            iconRefs.current[item.id] = el;
                          }}
                          className="inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center transition-transform duration-150 ease-out"
                        >
                          <Icon
                            size={15}
                            strokeWidth={1.6}
                            className={
                              isActive
                                ? "text-[var(--accent)]"
                                : "text-[var(--ink-muted)]"
                            }
                          />
                        </span>
                        <span
                          className={`overflow-hidden text-[13px] transition-opacity duration-200 ${
                            expanded
                              ? "ml-2.5 opacity-100"
                              : "pointer-events-none w-0 opacity-0"
                          }`}
                        >
                          {item.label}
                        </span>
                      </Link>

                      {expanded && (
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() => setWorkPopoverOpen((prev) => !prev)}
                          aria-expanded={workPopoverOpen}
                          aria-haspopup="menu"
                          aria-label="Filter Work categories"
                          className="relative z-10 inline-flex h-[32px] w-[26px] shrink-0 items-center justify-center rounded-[7px] text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-surface)]/80 hover:text-[var(--ink-primary)]"
                        >
                          <ChevronRight
                            size={13}
                            strokeWidth={1.7}
                            className={`transition-transform duration-200 ${
                              workPopoverOpen ? "text-[var(--accent)]" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <WorkLensPopover
                      open={workPopoverOpen}
                      activeLens={activeLens}
                      onSelect={handleSelectLens}
                      onPointerEnter={clearHoverCloseTimer}
                      onPointerLeave={schedulePopoverClose}
                    />
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavigate(item.id, e)}
                  onPointerMove={(e) => handleRowPointerMove(item.id, e)}
                  onPointerLeave={() => resetRowIcon(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  aria-label={!expanded ? `${item.label} (${item.hotkey})` : undefined}
                  title={!expanded ? `${item.label} (${item.hotkey})` : undefined}
                  className={`relative flex h-[40px] items-center overflow-hidden rounded-[10px] whitespace-nowrap transition-colors ${
                    isActive
                      ? "font-medium text-[var(--ink-primary)]"
                      : "font-normal text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  } ${expanded ? "justify-between px-2.5" : "justify-center px-0"}`}
                >
                  {isActive && (
                    <m.span
                      layoutId="vernier-active-prism"
                      transition={{
                        duration: 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="vernier-prism pointer-events-none absolute inset-0 rounded-[10px]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-2 left-0 w-[2.5px] rounded-full bg-[var(--accent)]"
                      />
                    </m.span>
                  )}

                  <span className="relative z-10 flex min-w-0 items-center">
                    <span
                      ref={(el) => {
                        iconRefs.current[item.id] = el;
                      }}
                      className="inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center transition-transform duration-150 ease-out"
                    >
                      <Icon
                        size={15}
                        strokeWidth={1.6}
                        className={
                          isActive
                            ? "text-[var(--accent)]"
                            : "text-[var(--ink-muted)]"
                        }
                      />
                    </span>
                    <span
                      className={`overflow-hidden text-[13px] transition-opacity duration-200 ${
                        expanded
                          ? "ml-2.5 opacity-100"
                          : "pointer-events-none w-0 opacity-0"
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>

                  {expanded && (
                    <span
                      aria-hidden="true"
                      className="relative z-10 text-[9.5px] tracking-[0.06em] text-[var(--ink-muted)] opacity-60 tabular-mono"
                    >
                      {item.hotkey}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Discreet divider + Pin / Unpin toggle (hidden completely when collapsed at rest) */}
          <div
            className={`overflow-hidden transition-all duration-200 ${
              expanded || isPinned
                ? "mt-2 max-h-[44px] border-t border-[var(--border-hairline)]/80 pt-1.5 opacity-100"
                : "pointer-events-none mt-0 max-h-0 border-t-0 pt-0 opacity-0"
            }`}
          >
            <button
              type="button"
              tabIndex={expanded || isPinned ? 0 : -1}
              suppressHydrationWarning
              onClick={onTogglePin}
              aria-pressed={isPinned}
              aria-label={isPinned ? "Unpin navigation" : "Keep navigation open"}
              title={isPinned ? "Unpin" : "Keep open"}
              className="flex h-[32px] w-full items-center gap-2.5 overflow-hidden rounded-[8px] px-2.5 text-[11px] whitespace-nowrap text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-surface)]/70 hover:text-[var(--ink-primary)]"
            >
              {isPinned ? (
                <PinOff
                  size={13.5}
                  strokeWidth={1.6}
                  className="shrink-0 text-[var(--accent)]"
                />
              ) : (
                <Pin size={13.5} strokeWidth={1.6} className="shrink-0" />
              )}
              <span className="truncate">{isPinned ? "Unpin" : "Keep open"}</span>
            </button>
          </div>

          {/* Interactive 10-tick draggable Vernier Scroll Track */}
          <VernierScrollTrack expanded={expanded} />
        </div>

        {/* Island 3: Live Karachi (PKT) Chronometer */}
        <ChronometerIsland expanded={expanded} />
      </aside>

      {/* Mobile-only (< 1024px) simple fixed bottom navigation bar */}
      <MobileBottomBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
    </>
  );
}
