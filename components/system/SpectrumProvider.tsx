"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { LensCategory, SpectrumMode } from "@/types/portfolio";
import { LightboxProvider } from "./MediaLightbox";

const STORAGE_KEY = "rm-spectrum";

interface SpectrumContextValue {
  spectrum: SpectrumMode;
  setSpectrum: (next: SpectrumMode, origin?: { x: number; y: number }) => void;
  toggleSpectrum: (origin?: { x: number; y: number }) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  activeLens: LensCategory;
  setActiveLens: (lens: LensCategory, syncUrl?: boolean) => void;
}

const SpectrumContext = createContext<SpectrumContextValue | null>(null);

function applyDataset(mode: SpectrumMode) {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.spectrum = mode;
  }
}

export function SpectrumProvider({ children }: { children: ReactNode }) {
  const [spectrum, setSpectrumState] = useState<SpectrumMode>("optical");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeLens, setActiveLensState] = useState<LensCategory>("all");

  // Keep the page strictly anchored to Orbit navy (#0A1324) -> Ground light (#F3F5F4)
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      applyDataset("optical");
      setSpectrumState("optical");
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors in restricted contexts
      }

      const params = new URLSearchParams(window.location.search);
      const lensParam = params.get("lens");
      if (
        lensParam === "all" ||
        lensParam === "ai-systems" ||
        lensParam === "commercial-web"
      ) {
        setActiveLensState(lensParam);
      }
    });

    return () => window.cancelAnimationFrame(raf);
  }, []);

  const setActiveLens = useCallback((lens: LensCategory, syncUrl = true) => {
    setActiveLensState(lens);
    if (syncUrl && typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (lens === "all") {
        url.searchParams.delete("lens");
      } else {
        url.searchParams.set("lens", lens);
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }, []);

  const setSpectrum = useCallback(
    (next: SpectrumMode, origin?: { x: number; y: number }) => {
      if (next === spectrum) return;

      const commit = () => {
        setSpectrumState(next);
        applyDataset(next);
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore storage quota or privacy-mode errors
        }
      };

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (
        typeof document !== "undefined" &&
        typeof document.startViewTransition === "function" &&
        !prefersReduced
      ) {
        const x = origin?.x ?? window.innerWidth - 96;
        const y = origin?.y ?? 24;
        document.documentElement.style.setProperty("--vt-x", `${x}px`);
        document.documentElement.style.setProperty("--vt-y", `${y}px`);
        document.startViewTransition(() => {
          flushSync(commit);
        });
      } else {
        commit();
      }
    },
    [spectrum]
  );

  const toggleSpectrum = useCallback(
    (origin?: { x: number; y: number }) => {
      setSpectrum(spectrum === "optical" ? "radar" : "optical", origin);
    },
    [setSpectrum, spectrum]
  );

  // Global Cmd+K / Ctrl+K listener (ignored inside form inputs)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const isFormElement =
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        Boolean(target?.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        if (isFormElement && !paletteOpen) return;
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (event.key === "Escape" && paletteOpen) {
        event.preventDefault();
        setPaletteOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen]);

  const value = useMemo<SpectrumContextValue>(
    () => ({
      spectrum,
      setSpectrum,
      toggleSpectrum,
      paletteOpen,
      setPaletteOpen,
      activeLens,
      setActiveLens,
    }),
    [spectrum, setSpectrum, toggleSpectrum, paletteOpen, activeLens, setActiveLens]
  );

  return (
    <SpectrumContext.Provider value={value}>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <LightboxProvider>{children}</LightboxProvider>
        </MotionConfig>
      </LazyMotion>
    </SpectrumContext.Provider>
  );
}

export function useSpectrum() {
  const ctx = useContext(SpectrumContext);
  if (!ctx) {
    throw new Error("useSpectrum must be used inside SpectrumProvider");
  }
  return ctx;
}
