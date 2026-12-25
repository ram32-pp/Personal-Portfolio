"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { m } from "motion/react";
import type { ProjectItem } from "@/types/portfolio";
import { DossierContent } from "./DossierContent";

interface DossierDrawerProps {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function DossierDrawer({ project, nextProject }: DossierDrawerProps) {
  const router = useRouter();

  const handleClose = useCallback(() => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/", { scroll: false });
    }
  }, [router]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study dossier`}
    >
      {/* Backdrop */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        onClick={handleClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
      />

      {/* Slide-over sheet */}
      <m.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 h-full w-full max-w-[1060px] overflow-y-auto border-l border-[var(--border-strong)] bg-[var(--bg-canvas)]"
      >
        <DossierContent
          project={project}
          nextProject={nextProject}
          isDrawer
          onClose={handleClose}
        />
      </m.div>
    </div>
  );
}
