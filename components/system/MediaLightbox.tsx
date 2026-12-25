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
import { AnimatePresence, m } from "motion/react";
import { X } from "lucide-react";

export interface LightboxItem {
  src: string;
  alt: string;
  title: string;
  year: string;
  category: string;
  caption?: string;
}

interface LightboxContextValue {
  openLightbox: (item: LightboxItem) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<LightboxItem | null>(null);

  const openLightbox = useCallback((item: LightboxItem) => {
    setActive(item);
  }, []);

  const closeLightbox = useCallback(() => {
    setActive(null);
  }, []);

  useEffect(() => {
    if (!active) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, closeLightbox]);

  const value = useMemo<LightboxContextValue>(
    () => ({ openLightbox, closeLightbox }),
    [openLightbox, closeLightbox]
  );

  return (
    <LightboxContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {active && (
          <m.div
            key="media-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} full-resolution preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#07090B]/88 p-4 backdrop-blur-md md:p-8"
          >
            <m.div
              key="media-lightbox-frame"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-[1180px] flex-col overflow-hidden border border-white/15 bg-[#0F1317] text-[#EDEDEB]"
            >
              {/* Top metadata bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 md:px-5">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] tracking-[0.08em] uppercase tabular-mono">
                  <span className="truncate font-medium text-[#EDEDEB]">
                    {active.title}
                  </span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span className="text-[#9AA5B1]">{active.year}</span>
                  <span aria-hidden="true" className="hidden text-white/35 sm:inline">
                    ·
                  </span>
                  <span className="hidden text-[#9AA5B1] sm:inline">
                    {active.category}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close full-resolution preview"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 text-[10px] tracking-[0.08em] text-[#EDEDEB] uppercase tabular-mono transition-colors hover:border-white/35 hover:bg-white/12"
                >
                  <span className="hidden sm:inline">ESC</span>
                  <X size={13} strokeWidth={1.6} />
                </button>
              </div>

              {/* Image stage */}
              <div className="flex flex-1 items-center justify-center overflow-auto bg-[#0A0C0F] p-2 md:p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.src}
                  alt={active.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>

              {/* Optional caption */}
              {active.caption && (
                <div className="border-t border-white/10 px-4 py-2.5 text-[12px] leading-[1.5] text-[#B5BDC6] md:px-5">
                  {active.caption}
                </div>
              )}
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) {
    throw new Error("useLightbox must be used inside LightboxProvider");
  }
  return ctx;
}
