"use client";

import { useSyncExternalStore } from "react";
import { Search } from "lucide-react";
import { useSpectrum } from "@/components/system/SpectrumProvider";

const emptySubscribe = () => () => {};
const getShortcutSnapshot = () =>
  /mac|iphone|ipad|ipod/i.test(navigator.userAgent) ? "⌘K" : "Ctrl K";
const getServerShortcutSnapshot = () => "Ctrl K";

/**
 * Standalone sculpted Search / Command keycap anchored directly on the bare page
 * canvas at top-right of <main>. Keeps a single Optical/Radar control inside the hero lens.
 */
export function TopDepthControls() {
  const { setPaletteOpen } = useSpectrum();
  const shortcutLabel = useSyncExternalStore(
    emptySubscribe,
    getShortcutSnapshot,
    getServerShortcutSnapshot
  );

  return (
    <div className="mx-auto flex w-full max-w-[1320px] items-center justify-end px-6 pt-4 pb-1 md:px-10 md:pt-5 lg:px-12 xl:px-14">
      <button
        type="button"
        suppressHydrationWarning
        onClick={() => setPaletteOpen(true)}
        aria-label={`Search and commands (${shortcutLabel})`}
        title={`Search and commands (${shortcutLabel})`}
        className="keycap-depth-btn pointer-events-auto inline-flex h-[34px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] px-3 text-[11px] font-medium tracking-[0.04em] leading-none text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] tabular-mono"
      >
        <Search size={13.5} strokeWidth={1.75} className="shrink-0" />
        <span className="hidden sm:inline">{shortcutLabel}</span>
      </button>
    </div>
  );
}

