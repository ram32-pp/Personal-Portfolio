import {
  CREDENTIALS,
  DISPATCH_ENTRIES,
  SHOW_UNIVERSITY_DETAILS,
  SITE_PROFILE,
} from "@/data/profile";
import { ArrowUpRight } from "lucide-react";
import { MEDIA_ASSETS } from "@/data/media";
import { SafeMediaFrame } from "@/components/system/SafeMediaFrame";
import { OrbitalArcsSvg } from "@/components/layout/OrbitalArcsSvg";

function PortraitMonogramPlate() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[var(--bg-surface)]">
      <span
        className="text-[clamp(3.75rem,7vw,5rem)] font-normal leading-none tracking-[-0.04em] text-[var(--ink-primary)]"
        style={{ fontFamily: "var(--font-serif-face), Georgia, serif" }}
      >
        RM
      </span>
    </div>
  );
}

export function LabAndDispatch() {
  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="ground-band surface-transition nav-gutter-pad relative z-10 scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-20 md:py-24"
    >
      <OrbitalArcsSvg variant="ground-c" />
      <div className="relative z-[2] mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Open science and research */}
          <div className="space-y-8 lg:col-span-7">
            <div className="border-b border-[var(--border-hairline)] pb-5">
              <h2
                id="lab-heading"
                className="font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
                style={{
                  fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)",
                  lineHeight: 1.1,
                }}
              >
                Open science and research
              </h2>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
              {DISPATCH_ENTRIES.map((entry) => (
                <div key={entry.title} className="py-7 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                      {entry.title}
                    </h3>
                    <span className="text-[12px] text-[var(--ink-muted)]">
                      {entry.meta}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-[58ch] text-[15px] leading-[1.64] text-[var(--ink-secondary)]">
                    {entry.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Quiet monogram portrait slot */}
            <div className="flex flex-col items-start gap-5 pt-2 sm:flex-row sm:items-end">
              <div className="w-[128px] shrink-0 overflow-hidden border border-[var(--border-hairline)] sm:w-[140px]">
                <SafeMediaFrame
                  poster={MEDIA_ASSETS.portrait.src}
                  alt={MEDIA_ASSETS.portrait.alt}
                  className="aspect-[3/4] w-full"
                  imgClassName="grayscale contrast-[1.06] scale-[1.12] origin-bottom"
                  objectPosition="center"
                  preferFallback={!MEDIA_ASSETS.portrait.available}
                  fallback={<PortraitMonogramPlate />}
                />
              </div>
              <div className="max-w-[36ch] space-y-1 text-[13.5px] leading-[1.58] text-[var(--ink-muted)]">
                <p className="font-medium text-[var(--ink-primary)]">
                  {SITE_PROFILE.publicName}
                </p>
                <p>{SITE_PROFILE.city}</p>
                <a
                  href={SITE_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-0.5 text-[12.5px] font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Credentials list */}
          <div className="lg:col-span-5">
            <div className="mb-8 border-b border-[var(--border-hairline)] pb-5">
              <h2
                className="font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
                style={{
                  fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)",
                  lineHeight: 1.1,
                }}
              >
                Credentials
              </h2>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
              {CREDENTIALS.map((item) => (
                <div
                  key={`${item.year}-${item.title}`}
                  className="flex flex-col gap-0.5 py-4 first:pt-0 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3"
                >
                  <span className="text-[12px] text-[var(--ink-muted)] tabular-mono sm:col-span-3">
                    {item.year}
                  </span>
                  <div className="space-y-0.5 sm:col-span-9">
                    <div className="text-[14.5px] font-medium leading-[1.35] text-[var(--ink-primary)]">
                      {item.title}
                    </div>
                    <div className="text-[12.5px] text-[var(--ink-muted)]">
                      {item.issuer}
                    </div>
                  </div>
                </div>
              ))}

              {SHOW_UNIVERSITY_DETAILS && (
                <div className="flex flex-col gap-0.5 bg-[var(--bg-surface)]/45 py-4 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3">
                  <span className="text-[12px] text-[var(--ink-muted)] tabular-mono sm:col-span-3">
                    {SITE_PROFILE.educationRecord.year}
                  </span>
                  <div className="space-y-0.5 sm:col-span-9">
                    <div className="text-[14.5px] font-medium leading-[1.35] text-[var(--ink-primary)]">
                      {SITE_PROFILE.educationRecord.title}
                    </div>
                    <div className="text-[12.5px] text-[var(--ink-muted)]">
                      {SITE_PROFILE.educationRecord.issuer}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
