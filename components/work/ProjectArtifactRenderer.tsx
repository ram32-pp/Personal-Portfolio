"use client";

import type { ProjectItem } from "@/types/portfolio";
import { MEDIA_ASSETS, SLUG_TO_MEDIA_KEY } from "@/data/media";
import { SafeMediaFrame } from "@/components/system/SafeMediaFrame";
import { ReticleFrame } from "@/components/system/ReticleFrame";
import { ClaroScrubberVisual } from "./ClaroScrubberVisual";
import { OmniParserScrubberVisual } from "./OmniParserScrubberVisual";
import { ReliefGridVisual } from "./ReliefGridVisual";
import { ZeroVarianceVisual } from "./ZeroVarianceVisual";
import { CommercialPlate, LabCodePlate } from "./CommercialPlate";
import { ArchitectureSchematic } from "./ArchitectureSchematic";

interface ProjectArtifactRendererProps {
  project: ProjectItem;
  mode: "preview" | "architecture";
  aspectClass?: string;
  omniMode?: "screenshot" | "demo";
  reliefMode?: "screenshot" | "wireframe";
  zeroMode?: "screenshot" | "schema";
}

export function ProjectArtifactRenderer({
  project,
  mode,
  aspectClass = "aspect-[16/10]",
  omniMode,
  reliefMode,
  zeroMode,
}: ProjectArtifactRendererProps) {
  if (mode === "architecture" && project.schematic) {
    return (
      <ReticleFrame className="flex h-full flex-1 flex-col">
        <ArchitectureSchematic schematic={project.schematic} />
      </ReticleFrame>
    );
  }

  let visual: React.ReactNode;
  switch (project.artifact) {
    case "claro-scrubber":
      visual = <ClaroScrubberVisual />;
      break;
    case "omniparser-scrubber":
      visual = <OmniParserScrubberVisual visualMode={omniMode} />;
      break;
    case "reliefgrid-visual":
      visual = <ReliefGridVisual viewMode={reliefMode} />;
      break;
    case "zero-variance-diff":
      visual = <ZeroVarianceVisual viewMode={zeroMode} />;
      break;
    case "commercial-plate": {
      const mediaKey = SLUG_TO_MEDIA_KEY[project.slug];
      const media = mediaKey ? MEDIA_ASSETS[mediaKey] : undefined;
      const shouldFetch = media ? media.available : Boolean(project.optionalMedia?.poster);
      visual = (
        <SafeMediaFrame
          poster={media?.src ?? project.optionalMedia?.poster}
          webm={project.optionalMedia?.webm}
          alt={media?.alt ?? project.optionalMedia?.alt ?? project.title}
          className={`w-full border border-[var(--border-hairline)] ${aspectClass}`}
          preferFallback={!shouldFetch}
          radarCalibrate={media?.radarCalibrate ?? true}
          objectPosition={media?.position ?? "top"}
          hoverZoom
          lightboxMeta={
            media
              ? {
                  title: media.title,
                  year: media.year,
                  category: media.category,
                  caption: media.caption,
                }
              : undefined
          }
          fallback={
            <CommercialPlate variant={project.plateVariant ?? "apex"} />
          }
        />
      );
      break;
    }
    case "lab-code-plate":
    default:
      visual = <LabCodePlate />;
      break;
  }

  return <ReticleFrame className="flex h-full flex-1 flex-col">{visual}</ReticleFrame>;
}
