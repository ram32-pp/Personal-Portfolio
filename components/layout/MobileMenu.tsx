"use client";

import { useEffect } from "react";
import { AnimatePresence, m } from "motion/react";
import { SITE_PROFILE } from "@/data/profile";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  navItems: { id: string; label: string; index: string }[];
  onOpenPalette: () => void;
}

export function MobileMenu({
  open,
  onClose,
  navItems,
  onOpenPalette,
}: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 top-[48px] bottom-0 z-50 flex flex-col justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-8 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={onClose}
                className="flex items-baseline justify-between border-b border-[var(--border-hairline)] py-5 text-[24px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]"
              >
                <span>{item.label}</span>
                <span className="text-[11px] tracking-[0.09em] text-[var(--ink-muted)] tabular-mono">
                  {item.index}
                </span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPalette();
              }}
              className="mt-6 flex w-full items-center justify-between border border-[var(--border-strong)] px-4 py-3 text-[11px] tracking-[0.09em] text-[var(--ink-primary)] uppercase tabular-mono"
            >
              <span>Open Command Palette</span>
              <span>⌘K</span>
            </button>
          </nav>

          <div className="space-y-2 border-t border-[var(--border-hairline)] pt-5 text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-mono">
            <div>{SITE_PROFILE.city}</div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
