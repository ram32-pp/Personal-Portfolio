"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  FileText,
  Layers,
  Search,
} from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { PROJECTS } from "@/data/projects";
import { SITE_PROFILE } from "@/data/profile";
import { isSafeHref } from "@/lib/schema";
import { useSpectrum } from "./SpectrumProvider";

interface PaletteItem {
  id: string;
  group: "Navigation" | "Lens" | "Dossiers" | "Actions";
  title: string;
  subtitle?: string;
  keywords: string;
  icon: "nav" | "lens" | "dossier" | "copy" | "ext" | "file";
  run: () => void;
}

const GROUP_ORDER: PaletteItem["group"][] = [
  "Navigation",
  "Lens",
  "Dossiers",
  "Actions",
];

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, setActiveLens } = useSpectrum();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const items = useMemo<PaletteItem[]>(() => {
    const jumpTo = (hash: string) => {
      setPaletteOpen(false);
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/#${hash}`);
      }
    };

    const navItems: PaletteItem[] = [
      {
        id: "nav-work",
        group: "Navigation",
        title: "Work",
        keywords: "work projects portfolio selected",
        icon: "nav",
        run: () => jumpTo("work"),
      },
      {
        id: "nav-capabilities",
        group: "Navigation",
        title: "Capabilities",
        keywords: "capabilities spec services stack engineering",
        icon: "nav",
        run: () => jumpTo("capabilities"),
      },
      {
        id: "nav-lab",
        group: "Navigation",
        title: "Credentials",
        keywords: "credentials lab pulsarium astronomy sgac",
        icon: "nav",
        run: () => jumpTo("lab"),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        title: "Tell me what you’re building",
        keywords: "contact brief email commission hire",
        icon: "nav",
        run: () => jumpTo("contact"),
      },
    ];

    const lensItems: PaletteItem[] = [
      {
        id: "lens-all",
        group: "Lens",
        title: "Filter: All",
        keywords: "filter lens all reset",
        icon: "lens",
        run: () => {
          setActiveLens("all");
          jumpTo("work");
        },
      },
      {
        id: "lens-ai",
        group: "Lens",
        title: "Filter: AI and systems",
        keywords: "filter lens ai systems satellite insar data",
        icon: "lens",
        run: () => {
          setActiveLens("ai-systems");
          jumpTo("work");
        },
      },
      {
        id: "lens-web",
        group: "Lens",
        title: "Filter: Business websites",
        keywords: "filter lens commercial web storefront editorial",
        icon: "lens",
        run: () => {
          setActiveLens("commercial-web");
          jumpTo("work");
        },
      },
    ];

    const dossierItems: PaletteItem[] = PROJECTS.map((project) => ({
      id: `project-${project.slug}`,
      group: "Dossiers",
      title: project.title,
      subtitle: project.subtitle,
      keywords: `${project.title} ${project.legacyName ?? ""} ${project.subtitle} ${project.tags.join(" ")} ${project.kind}`,
      icon: "dossier",
      run: () => {
        setPaletteOpen(false);
        router.push(`/work/${project.slug}`, { scroll: false });
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "action-email",
        group: "Actions",
        title: copied ? "Email Copied" : "Copy Email Address",
        subtitle: SITE_PROFILE.email,
        keywords: "copy email mail contact ram",
        icon: "copy",
        run: () => {
          navigator.clipboard?.writeText(SITE_PROFILE.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            setPaletteOpen(false);
          }, 700);
        },
      },
      {
        id: "action-linkedin",
        group: "Actions",
        title: "Open LinkedIn",
        subtitle: "linkedin.com/in/rammaharaj",
        keywords: "linkedin profile social",
        icon: "ext",
        run: () => {
          setPaletteOpen(false);
          if (isSafeHref(SITE_PROFILE.linkedinUrl)) {
            window.location.assign(SITE_PROFILE.linkedinUrl);
          }
        },
      },
      {
        id: "action-cv",
        group: "Actions",
        title: "Download resume",
        subtitle: isSafeHref(SITE_PROFILE.cvPdfPath)
          ? SITE_PROFILE.cvMetaNote
          : "Request via contact",
        keywords: "cv resume pdf download",
        icon: "file",
        run: () => {
          setPaletteOpen(false);
          if (isSafeHref(SITE_PROFILE.cvPdfPath)) {
            window.location.assign(SITE_PROFILE.cvPdfPath);
          }
        },
      },
    ];

    return [
      ...navItems,
      ...lensItems,
      ...dossierItems,
      ...actionItems,
    ];
  }, [copied, router, setActiveLens, setPaletteOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay = `${item.title} ${item.subtitle ?? ""} ${item.keywords}`.toLowerCase();
      return q.split(/\s+/).every((part) => hay.includes(part));
    });
  }, [items, query]);

  const grouped = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: filtered.filter((item) => item.group === group),
    })).filter((entry) => entry.items.length > 0);
  }, [filtered]);

  const flatFiltered = useMemo(
    () => grouped.flatMap((entry) => entry.items),
    [grouped]
  );

  const closePalette = () => {
    setQuery("");
    setSelectedIndex(0);
    setPaletteOpen(false);
  };

  // Body scroll lock & focus management
  useEffect(() => {
    if (!paletteOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = previousOverflow;
    };
  }, [paletteOpen]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        flatFiltered.length === 0 ? 0 : (prev + 1) % flatFiltered.length
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        flatFiltered.length === 0
          ? 0
          : (prev - 1 + flatFiltered.length) % flatFiltered.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      flatFiltered[selectedIndex]?.run();
    } else if (event.key === "Tab" && dialogRef.current) {
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        "input, button, [tabindex]:not([tabindex='-1'])"
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const renderIcon = (icon: PaletteItem["icon"]) => {
    const props = { size: 14, strokeWidth: 1.25, className: "shrink-0 text-[var(--ink-muted)]" };
    switch (icon) {
      case "nav":
        return <Compass {...props} />;
      case "lens":
        return <Layers {...props} />;
      case "copy":
        return copied ? (
          <Check size={14} strokeWidth={1.5} className="shrink-0 text-[var(--accent)]" />
        ) : (
          <Copy {...props} />
        );
      case "ext":
        return <ArrowUpRight {...props} />;
      case "file":
        return <FileText {...props} />;
      default:
        return <Compass {...props} />;
    }
  };

  return (
    <AnimatePresence>
      {paletteOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closePalette}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <m.div
            ref={dialogRef}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-[540px] border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
              <Search size={14} strokeWidth={1.25} className="text-[var(--ink-muted)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Jump to section, filter lens, or open dossier…"
                aria-label="Search commands and dossiers"
                className="w-full bg-transparent text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                className="shrink-0 border border-[var(--border-hairline)] px-1.5 py-0.5 text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-mono hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto py-2">
              {flatFiltered.length === 0 ? (
                <div className="px-4 py-10 text-center text-[13px] text-[var(--ink-muted)]">
                  No matching commands or dossiers.
                </div>
              ) : (
                grouped.map((section) => (
                  <div key={section.group} className="py-1">
                    <div className="px-4 py-1.5 text-[10px] tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
                      {section.group}
                    </div>
                    {section.items.map((item) => {
                      const idx = flatFiltered.findIndex((entry) => entry.id === item.id);
                      const isActive = idx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => item.run()}
                          className={`flex w-full items-center justify-between gap-3 px-4 py-2 text-left transition-colors ${
                            isActive
                              ? "bg-[var(--accent-soft)] text-[var(--ink-primary)]"
                              : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {renderIcon(item.icon)}
                            <span className="truncate text-[13px] font-medium">
                              {item.title}
                            </span>
                          </span>
                          {item.subtitle && (
                            <span className="hidden max-w-[44%] shrink-0 truncate text-[11px] text-[var(--ink-muted)] tabular-mono sm:inline">
                              {item.subtitle}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-4 py-2 text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-mono">
              <span>↑↓ Navigate · Enter Run</span>
              <span>{SITE_PROFILE.publicName}</span>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
