"use client";

import Link from "next/link";
import { VERNIER_NAV_ITEMS } from "./navConfig";

interface MobileBottomBarProps {
  activeSection: string;
  onNavigate: (id: string, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Simple, high-legibility fixed bottom navigation bar for viewports < 1024px.
 * Every control maintains a >= 44px touch target with plain icon + text labels.
 */
export function MobileBottomBar({
  activeSection,
  onNavigate,
}: MobileBottomBarProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <ul className="mx-auto grid max-w-[540px] grid-cols-4 items-stretch">
        {VERNIER_NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = item.Icon;
          return (
            <li key={item.id} className="flex">
              <Link
                href={`/#${item.id}`}
                onClick={(e) => onNavigate(item.id, e)}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex min-h-[58px] w-full flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[var(--accent)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 top-0 h-[2px] rounded-b-full bg-[var(--accent)]"
                  />
                )}
                <Icon
                  size={17}
                  strokeWidth={isActive ? 2 : 1.65}
                  aria-hidden="true"
                />
                <span>{item.shortLabel}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
