import { Home, Layers, LayoutGrid, Mail } from "lucide-react";
import type { LensCategory } from "@/types/portfolio";

export interface VernierNavItem {
  id: string;
  label: string;
  shortLabel: string;
  hotkey: string;
  hasWorkMenu?: boolean;
  Icon: typeof Home;
}

export const VERNIER_NAV_ITEMS: VernierNavItem[] = [
  { id: "overview", label: "Overview", shortLabel: "Home", hotkey: "1", Icon: Home },
  { id: "work", label: "Work", shortLabel: "Work", hotkey: "2", hasWorkMenu: true, Icon: LayoutGrid },
  { id: "capabilities", label: "Capabilities", shortLabel: "Skills", hotkey: "3", Icon: Layers },
  { id: "contact", label: "Contact", shortLabel: "Contact", hotkey: "4", Icon: Mail },
];

export const WORK_LENS_OPTIONS: { lens: LensCategory; label: string }[] = [
  { lens: "all", label: "All" },
  { lens: "ai-systems", label: "AI and systems" },
  { lens: "commercial-web", label: "Business websites" },
];

export function getSectionAnchorProgress(id: string): number {
  if (typeof document === "undefined") return 0;
  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  if (id === "overview") return 0;
  const el = document.getElementById(id);
  if (!el) return 0;
  const top = el.getBoundingClientRect().top + window.scrollY;
  return Math.max(0, Math.min(1, top / maxScroll));
}

export function getSectionLabelForProgress(progress: number): string {
  if (typeof document === "undefined") return "OVERVIEW";
  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const y = progress * maxScroll + window.innerHeight * 0.28;
  let current = "OVERVIEW";
  for (const item of VERNIER_NAV_ITEMS) {
    const el = document.getElementById(item.id);
    if (!el) continue;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (top <= y) {
      current = item.label.toUpperCase();
    }
  }
  return current;
}
