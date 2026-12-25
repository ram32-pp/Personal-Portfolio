"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Maximize2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { useLightbox, type LightboxItem } from "./MediaLightbox";

interface SafeMediaFrameProps {
  poster?: string;
  webm?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallback: ReactNode;
  /** Disable attempting to fetch local media when none is provided yet */
  preferFallback?: boolean;
  /** Eagerly load above-the-fold imagery */
  priority?: "high" | "low";
  /** Apply gentle brightness calibration in dark RADAR mode */
  radarCalibrate?: boolean;
  /** Focal alignment for object-cover */
  objectPosition?: "center" | "top";
  /** Object fit mode for live screenshots */
  objectFit?: "cover" | "contain";
  /** Optional custom background class for object-contain stage (e.g. bg-[#0B0D10] for dark UI captures) */
  stageBgClass?: string;
  /** Optional non-destructive CSS crop window (e.g. hide app chrome ribbon while lightbox stays full-frame) */
  cropBox?: {
    aspectRatio: string;
    topPercent: number;
  };
  /** Gentle hover scale zoom when displaying live photography/screenshot */
  hoverZoom?: boolean;
  /** Optional metadata to enable click-to-zoom lightbox when real image is loaded */
  lightboxMeta?: Omit<LightboxItem, "src" | "alt">;
  /** Notify parent card when real asset loading transitions between loading / loaded / error */
  onLoadStateChange?: (state: "loading" | "loaded" | "error") => void;
}

/**
 * Resilient media container wired to /public/media/* (or HTTPS URLs).
 * - Zero CLS (caller sets explicit aspect ratio).
 * - Shows a crisp "LOADING CAPTURE…" skeleton while fetching so fallbacks never
 *   masquerade as real screenshots during network load.
 * - Falls back ONLY when `onError` genuinely fires (or `preferFallback` is true),
 *   logging the exact failed `src` via `console.warn`.
 */
export function SafeMediaFrame({
  poster,
  webm,
  alt,
  className,
  imgClassName,
  fallback,
  preferFallback = true,
  priority = "low",
  radarCalibrate = false,
  objectPosition = "center",
  objectFit = "cover",
  stageBgClass,
  cropBox,
  hoverZoom = false,
  lightboxMeta,
  onLoadStateChange,
}: SafeMediaFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const onLoadStateChangeRef = useRef(onLoadStateChange);
  const { openLightbox } = useLightbox();

  const [posterFailed, setPosterFailed] = useState(preferFallback || !poster);
  const [posterLoaded, setPosterLoaded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(preferFallback || !webm);

  useEffect(() => {
    onLoadStateChangeRef.current = onLoadStateChange;
  }, [onLoadStateChange]);

  // Sync load/error state for cached images or immediate failures before hydration
  useEffect(() => {
    if (preferFallback || !poster) {
      onLoadStateChangeRef.current?.("error");
      return;
    }
    if (posterFailed) {
      onLoadStateChangeRef.current?.("error");
      return;
    }
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      if (img.naturalWidth > 0) {
        setPosterLoaded(true);
        onLoadStateChangeRef.current?.("loaded");
      } else {
        console.warn(`[SafeMediaFrame] Failed to load image (complete/empty): ${poster}`);
        setPosterLoaded(false);
        setPosterFailed(true);
        onLoadStateChangeRef.current?.("error");
      }
    } else {
      onLoadStateChangeRef.current?.("loading");
    }
  }, [poster, posterFailed, preferFallback]);

  useEffect(() => {
    if (videoFailed || !videoRef.current || !containerRef.current) return;
    const videoEl = videoRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {
              // Autoplay blocked or file missing
            });
          } else {
            videoEl.pause();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [videoFailed]);

  const showVideo = Boolean(webm && !videoFailed);
  const tryPoster = Boolean(poster && !posterFailed && !showVideo);
  const isActivelyLoading = tryPoster && !posterLoaded;
  const canOpenLightbox = Boolean(lightboxMeta && tryPoster && posterLoaded && poster);

  const handleOpenLightbox = () => {
    if (!canOpenLightbox || !lightboxMeta || !poster) return;
    openLightbox({
      src: poster,
      alt,
      ...lightboxMeta,
    });
  };

  return (
    <div
      ref={containerRef}
      style={
        cropBox && tryPoster
          ? { aspectRatio: cropBox.aspectRatio }
          : undefined
      }
      className={cn(
        "group/media relative overflow-hidden",
        objectFit === "contain" && (stageBgClass ?? "bg-[var(--media-stage-bg)]"),
        className
      )}
    >
      {/* Crisp subtle loading state while fetching real screenshot */}
      {isActivelyLoading && (
        <div
          aria-live="polite"
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            stageBgClass ?? "bg-[var(--media-stage-bg)]"
          )}
        >
          <span className="animate-pulse border border-white/15 bg-black/25 px-3 py-1.5 text-[10px] font-medium tracking-[0.11em] text-[var(--ink-muted)] uppercase tabular-mono">
            LOADING CAPTURE…
          </span>
        </div>
      )}

      {/* Render fallback strictly when media is disabled/absent or onError genuinely fired */}
      {!showVideo && !tryPoster && (
        <div className="h-full w-full">{fallback}</div>
      )}

      {showVideo ? (
        <video
          ref={videoRef}
          src={webm}
          poster={!posterFailed ? poster : undefined}
          muted
          loop
          playsInline
          aria-label={alt}
          onError={() => {
            console.warn(`[SafeMediaFrame] Failed to load video: ${webm}`);
            setVideoFailed(true);
            onLoadStateChange?.("error");
          }}
          className={cn(
            "h-full w-full",
            objectFit === "contain" ? "object-contain" : "object-cover",
            objectPosition === "top" ? "object-top" : "object-center",
            radarCalibrate && "media-radar-calibrated",
            imgClassName
          )}
        />
      ) : (
        tryPoster && (
          /* Deliberate native <img> so missing /media/* cleanly triggers onError fallback */
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            src={poster}
            alt={alt}
            loading={priority === "high" ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority === "high" ? "high" : "auto"}
            referrerPolicy="no-referrer"
            onLoad={() => {
              setPosterLoaded(true);
              onLoadStateChange?.("loaded");
            }}
            onError={() => {
              console.warn(`[SafeMediaFrame] Failed to load image: ${poster}`);
              setPosterLoaded(false);
              setPosterFailed(true);
              onLoadStateChange?.("error");
            }}
            style={
              cropBox
                ? { top: `-${cropBox.topPercent}%`, left: 0, width: "100%", height: "auto" }
                : undefined
            }
            className={cn(
              "transition-[opacity,transform]",
              cropBox
                ? "pointer-events-none absolute max-w-none"
                : cn(
                    "absolute inset-0 h-full w-full",
                    objectFit === "contain" ? "object-contain" : "object-cover",
                    objectPosition === "top" ? "object-top" : "object-center"
                  ),
              posterLoaded ? "opacity-100" : "opacity-0",
              radarCalibrate && "media-radar-calibrated",
              hoverZoom &&
                (objectFit === "contain"
                  ? "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/media:scale-[1.015]"
                  : "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/media:scale-[1.025]"),
              !hoverZoom && "duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
              imgClassName
            )}
          />
        )
      )}

      {/* Full-resolution lightbox trigger appears only when real image loaded */}
      {canOpenLightbox && (
        <button
          type="button"
          suppressHydrationWarning
          onClick={handleOpenLightbox}
          aria-label={`Inspect ${lightboxMeta?.title ?? alt} full resolution`}
          className="absolute inset-0 z-10 flex cursor-zoom-in items-end justify-end bg-transparent p-3 opacity-90 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 lg:opacity-0 lg:group-hover/media:opacity-100"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0F1317]/82 px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#EDEDEB] uppercase tabular-mono backdrop-blur-md">
            <Maximize2 size={11} strokeWidth={1.6} />
            <span>Expand</span>
          </span>
        </button>
      )}
    </div>
  );
}
