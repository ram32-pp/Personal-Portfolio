import type { ProjectItem } from "@/types/portfolio";

interface CommercialPlateProps {
  variant: NonNullable<ProjectItem["plateVariant"]>;
  compact?: boolean;
}

/**
 * Five bespoke art-directed editorial SVG/CSS plates used until real
 * project photography is dropped into /public/media/*.webp.
 */
export function CommercialPlate({ variant, compact = false }: CommercialPlateProps) {
  const pad = compact ? "p-4" : "p-6 md:p-8";

  if (variant === "apex") {
    return (
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111316] text-[#EDEDEB] ${pad}`}>
        <div className="flex items-center justify-between text-[9px] tracking-[0.12em] text-[#838E9A] uppercase tabular-mono">
          <span>01 / PRODUCT STAGE</span>
          <span>ORTHOGRAPHIC</span>
        </div>
        <div className="flex flex-1 items-center justify-center py-4">
          <svg
            viewBox="0 0 220 140"
            className="h-auto w-[62%] max-w-[240px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <polygon points="110,16 176,48 176,104 110,132 44,104 44,48" stroke="#EDEDEB" strokeOpacity="0.82" strokeWidth="1" />
            <line x1="110" y1="16" x2="110" y2="72" stroke="#20B2AA" strokeWidth="0.9" strokeDasharray="3 3" />
            <line x1="44" y1="48" x2="110" y2="72" stroke="#EDEDEB" strokeOpacity="0.45" strokeWidth="0.85" />
            <line x1="176" y1="48" x2="110" y2="72" stroke="#EDEDEB" strokeOpacity="0.45" strokeWidth="0.85" />
            <line x1="110" y1="72" x2="110" y2="132" stroke="#EDEDEB" strokeOpacity="0.55" strokeWidth="0.85" />
            <circle cx="110" cy="72" r="2.5" fill="#20B2AA" />
          </svg>
        </div>
        <div className="flex items-baseline justify-between border-t border-[#262B31] pt-2.5">
          <span className="text-[13px] font-medium tracking-[-0.01em]">Apex Launch</span>
          <span className="text-[9px] tracking-[0.09em] text-[#838E9A] uppercase tabular-mono">
            3D Hardware Stage
          </span>
        </div>
      </div>
    );
  }

  if (variant === "atelier") {
    return (
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F1EEE7] text-[#17191C] ${pad}`}>
        <div className="flex items-center justify-between text-[9px] tracking-[0.14em] text-[#575E66] uppercase tabular-mono">
          <span>DINING MONOGRAPH</span>
          <span>MENU · INDEX</span>
        </div>
        <div className="my-auto py-4 text-center">
          <div
            className="text-[clamp(1.75rem,3vw,2.6rem)] font-normal tracking-[0.06em]"
            style={{ fontFamily: "var(--font-serif-face), Georgia, serif" }}
          >
            ATELIER
          </div>
          <div className="mx-auto mt-3 max-w-[190px] space-y-1.5 border-t border-b border-[#C9C4B8] py-2 text-[9px] tracking-[0.1em] text-[#575E66] uppercase tabular-mono">
            <div className="flex justify-between"><span>I. FIRST</span><span>SEASONAL</span></div>
            <div className="flex justify-between"><span>II. HEARTH</span><span>CELLAR</span></div>
            <div className="flex justify-between"><span>III. TABLE</span><span>EVENING</span></div>
          </div>
        </div>
        <div className="text-center text-[9px] tracking-[0.12em] text-[#575E66] uppercase tabular-mono">
          Hospitality · Reservations
        </div>
      </div>
    );
  }

  if (variant === "elara") {
    return (
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#E9ECEB] text-[#121417] ${pad}`}>
        <div className="flex items-center justify-between text-[9px] tracking-[0.11em] text-[#575E66] uppercase tabular-mono">
          <span>ELARA · ELEVATION</span>
          <span>RESIDENTIAL</span>
        </div>
        <div className="relative my-auto flex h-[110px] items-end justify-center gap-2 py-2">
          <div className="h-[68%] w-[24%] border border-[#121417]/70 bg-[#FFFFFF]/65" />
          <div className="h-[92%] w-[32%] border border-[#121417] bg-[#FFFFFF]" />
          <div className="h-[46%] w-[22%] border border-[#121417]/55 bg-[#D6DCDA]/60" />
          <div className="absolute inset-x-0 bottom-2 h-px bg-[#121417]" />
        </div>
        <div className="flex items-center justify-between text-[10px] tracking-[0.09em] text-[#3B4249] uppercase tabular-mono">
          <span>Elara Properties</span>
          <span>Index 07</span>
        </div>
      </div>
    );
  }

  if (variant === "turphene") {
    return (
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#EAE5DC] text-[#1C1A17] ${pad}`}>
        <div className="flex items-center justify-between text-[9px] tracking-[0.11em] text-[#5C554C] uppercase tabular-mono">
          <span>TURPHENE · STUDIO</span>
          <span>1 : 1.618</span>
        </div>
        <div className="my-auto grid h-[106px] grid-cols-12 gap-1.5 py-2">
          <div className="col-span-7 border border-[#B8B0A2] bg-[#F6F3ED]" />
          <div className="col-span-5 grid grid-rows-2 gap-1.5">
            <div className="border border-[#B8B0A2] bg-[#DDD5C7]" />
            <div className="border border-[#8E8577] bg-[#C8BEB0]" />
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#C6BEB1] pt-2 text-[9px] tracking-[0.09em] text-[#5C554C] uppercase tabular-mono">
          <span>Spatial Proportion</span>
          <span>Interiors</span>
        </div>
      </div>
    );
  }

  // alfaraz
  return (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F5F4F0] text-[#121417] ${pad}`}>
      <div className="flex items-center justify-between text-[9px] tracking-[0.11em] text-[#575E66] uppercase tabular-mono">
        <span>AL-FARAZ · CATALOG</span>
        <span>FORM STUDY</span>
      </div>
      <div className="my-auto flex items-center justify-center py-3">
        <svg
          viewBox="0 0 200 100"
          className="h-auto w-[68%] max-w-[200px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <line x1="16" y1="84" x2="184" y2="84" stroke="#ABA79D" strokeWidth="1" />
          <rect x="44" y="34" width="112" height="14" stroke="#121417" strokeWidth="1.2" />
          <line x1="56" y1="48" x2="52" y2="84" stroke="#121417" strokeWidth="1.2" />
          <line x1="144" y1="48" x2="148" y2="84" stroke="#121417" strokeWidth="1.2" />
          <rect x="70" y="18" width="60" height="16" stroke="#0F766E" strokeWidth="0.9" strokeDasharray="3 3" />
        </svg>
      </div>
      <div className="flex items-center justify-between border-t border-[#D6D3CB] pt-2 text-[9px] tracking-[0.09em] text-[#575E66] uppercase tabular-mono">
        <span>Structured Browsing</span>
        <span>Furniture</span>
      </div>
    </div>
  );
}

export function LabCodePlate() {
  return (
    <div className="flex flex-col border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-[10px] tracking-[0.09em] text-[var(--ink-muted)] uppercase tabular-mono">
        <span>spectral_hubble.cpp</span>
        <span>C++ OOP · FILE LOG</span>
      </div>
      <pre className="overflow-x-auto p-5 text-[11px] leading-[1.7] text-[var(--ink-secondary)] tabular-mono">
        <code>
          <span className="text-[var(--code-key)]">class</span> SpectralRecord {"{\n"}
          {"  "}<span className="text-[var(--code-key)]">double</span> lambdaObs, lambdaRest;{"\n"}
          {"  "}<span className="text-[var(--code-key)]">public</span>:{"\n"}
          {"    "}<span className="text-[var(--code-key)]">double</span> redshift() <span className="text-[var(--code-key)]">const</span> {"{"} <span className="text-[var(--code-key)]">return</span> (lambdaObs - lambdaRest) / lambdaRest; {"}\n"}
          {"    "}<span className="text-[var(--code-key)]">double</span> recessionKmS(<span className="text-[var(--code-key)]">double</span> cKmS) <span className="text-[var(--code-key)]">const</span> {"{"} <span className="text-[var(--code-key)]">return</span> redshift() * cKmS; {"}\n"}
          {"};\n"}
          <span className="text-[var(--ink-muted)]">{"// Dynamic allocation + automated log export per observation run"}</span>
        </code>
      </pre>
    </div>
  );
}
