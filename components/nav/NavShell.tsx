"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { FloatingVernierNav } from "./FloatingVernierNav";
import { TopDepthControls } from "./TopDepthControls";

const PIN_STORAGE_KEY = "rm-nav-pinned";

interface NavShellProps {
  children: ReactNode;
}

/**
 * Client layout shell coordinating the pinned/unpinned gutter contract between
 * the desktop Floating Vernier Spine and <main>, keeping SSR hydration clean.
 */
export function NavShell({ children }: NavShellProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isPinned, setIsPinned] = useState(false);

  // Hydrate pin preference strictly on client after mount to avoid hydration mismatches
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        if (window.localStorage.getItem(PIN_STORAGE_KEY) === "1") {
          setIsPinned(true);
        }
      } catch {
        // Ignore storage errors in restricted contexts
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleTogglePin = useCallback(() => {
    setIsPinned((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(PIN_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <>
      <FloatingVernierNav isPinned={isPinned} onTogglePin={handleTogglePin} />
      <main
        data-nav-pinned={isPinned ? "true" : "false"}
        className="relative z-10 pb-16 lg:pb-0"
      >
        <div
          className={
            isHome
              ? "nav-gutter-pad pointer-events-none absolute inset-x-0 top-0 z-20"
              : "nav-gutter-pad relative"
          }
        >
          <TopDepthControls />
        </div>
        {children}
      </main>
    </>
  );
}
