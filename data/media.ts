export type MediaAssetKey =
  | "claro_optical"
  | "claro_insar"
  | "claro_dhabeji"
  | "claro_rohri"
  | "omniparser"
  | "reliefgrid_ai"
  | "zero_variance_fin"
  | "turphene_interiors"
  | "al_faraz_furniture"
  | "apex_launch"
  | "atelier_restaurant"
  | "elara_properties"
  | "portrait";

export interface MediaAssetEntry {
  src: string;
  alt: string;
  aspect: "16/10" | "16/9" | "3/4";
  fit: "cover" | "contain";
  position: "center" | "top";
  priority: "high" | "low";
  title: string;
  year: string;
  category: string;
  caption: string;
  /** Apply gentle brightness calibration in dark RADAR mode for bright UI screenshots */
  radarCalibrate: boolean;
  /** Whether a verified, guardrail-safe file exists at `src` in public/media/ */
  available: boolean;
}

/**
 * Centralized media registry.
 * Every active `src` begins with "/media/" (served by Next.js from /public/media/)
 * and is matched to the exact uploaded filename and extension.
 */
export const MEDIA_ASSETS: Record<MediaAssetKey, MediaAssetEntry> = {
  claro_optical: {
    src: "/media/claro/Screenshot%20(554).png",
    alt: "Claro Sector 3 Jhimpir 50MW Wind Corridor Sentinel-2 satellite telemetry view",
    aspect: "16/9",
    fit: "contain",
    position: "center",
    priority: "high",
    title: "Claro — Jhimpir 50MW Wind Corridor",
    year: "2026",
    category: "Satellite Diagnostics",
    caption: "Claro v5.0 live telemetry over Sector 3: Jhimpir 50MW Wind Corridor (8.99 km · 181 stations · 5 critical).",
    radarCalibrate: false,
    available: true,
  },
  claro_insar: {
    src: "/media/claro/Screenshot%20(556).png",
    alt: "Claro Sector 1 Jamshoro-Karachi 500 kV Line satellite telemetry viewport",
    aspect: "16/9",
    fit: "contain",
    position: "center",
    priority: "high",
    title: "Claro — Jamshoro–Karachi 500 kV",
    year: "2026",
    category: "Satellite Diagnostics",
    caption: "Claro v5.0 live telemetry over Sector 1: Jamshoro–Karachi 500 kV Line (14.20 km · 14 scatterers · 95% coherence).",
    radarCalibrate: false,
    available: true,
  },
  claro_dhabeji: {
    src: "/media/claro/Screenshot%20(558).png",
    alt: "Claro Sector 2 Dhabeji-Bin Qasim 132 kV Grid satellite telemetry viewport",
    aspect: "16/9",
    fit: "contain",
    position: "center",
    priority: "high",
    title: "Claro — Dhabeji–Bin Qasim 132 kV",
    year: "2026",
    category: "Satellite Diagnostics",
    caption: "Claro v5.0 live telemetry over Sector 2: Dhabeji–Bin Qasim 132 kV Grid (27.83 km · 42 scatterers · 68% coherence).",
    radarCalibrate: false,
    available: true,
  },
  claro_rohri: {
    src: "/assets/aistudio/Gemini_Generated_Image_dfe96bd41f8559f2_ff042fca.jpeg",
    alt: "Claro Rohri Canal Flood Bund illustrative telemetry preview showing Sukkur Barrage and Babarloi reach",
    aspect: "16/10",
    fit: "cover",
    position: "top",
    priority: "high",
    title: "Claro — Rohri Canal Embankments",
    year: "2026",
    category: "Satellite Diagnostics",
    caption: "Illustrative concept preview for the Rohri Canal Flood Bund (Sukkur–Khairpur reach). Demo screening data only — not confirmed structural damage.",
    radarCalibrate: false,
    available: true,
  },
  omniparser: {
    src: "/media/omniparser/AI_document_parsing_dashboard_mo%C3%A2%C2%80%C2%A6_2K_20260926131325.jpg",
    alt: "OmniParser unstructured intake to structured financial table extraction interface",
    aspect: "16/10",
    fit: "cover",
    position: "top",
    priority: "low",
    title: "OmniParser",
    year: "2026",
    category: "Multimodal AI Intake",
    caption: "Structured extraction interface converting raw invoice text into typed, confidence-scored tables.",
    radarCalibrate: false,
    available: true,
  },
  reliefgrid_ai: {
    src: "/media/reliefgrid-ai/Screenshot%20(274).png",
    alt: "ReliefGrid-AI coordinator command center map and triage queue over Karachi",
    aspect: "16/10",
    fit: "cover",
    position: "top",
    priority: "low",
    title: "ReliefGrid-AI",
    year: "2026",
    category: "Real-Time Triage",
    caption: "Coordinator command center displaying live triage queues verified across voice, text, and location signals.",
    radarCalibrate: false,
    available: true,
  },
  zero_variance_fin: {
    src: "/media/zero-variance-fin/Screenshot%202026-10-18%20194705.png",
    alt: "Financial Statement Generator pipeline runner terminal summary",
    aspect: "16/10",
    fit: "contain",
    position: "center",
    priority: "low",
    title: "Financial Statement Generator",
    year: "2026",
    category: "Automated Pipeline",
    caption: "Reads listed manufacturers’ financial statement PDFs and writes formula-ready Excel workbooks.",
    radarCalibrate: false,
    // Real pipeline runner capture (note: displays local Windows D:\ paths)
    available: true,
  },
  turphene_interiors: {
    src: "/media/turphene-interiors/Screenshot%20(260).png",
    alt: "Turphene Interiors editorial studio website showcase",
    aspect: "16/10",
    fit: "cover",
    position: "top",
    priority: "low",
    title: "Turphene Interiors",
    year: "2026",
    category: "Commercial Web",
    caption: "Editorial studio website showcase focused on spatial proportion and clean navigation.",
    radarCalibrate: true,
    available: true,
  },
  al_faraz_furniture: {
    src: "/media/al-faraz-furniture/Screenshot%20(251).png",
    alt: "Al-Faraz Furniture European White Oak material specimen catalog interface",
    aspect: "16/10",
    fit: "cover",
    position: "top",
    priority: "low",
    title: "Al-Faraz Furniture",
    year: "2026",
    category: "Commercial Web",
    caption: "Structured wood specimen catalog built for fast browsing and quote clarity.",
    radarCalibrate: true,
    available: true,
  },
  apex_launch: {
    src: "/media/apex-launch/Screenshot%20(242).png",
    alt: "Apex Launch global marketplace hardware catalog interface",
    aspect: "16/10",
    fit: "cover",
    position: "top",
    priority: "low",
    title: "Apex Launch",
    year: "2026",
    category: "Commercial Web",
    caption: "Interactive hardware storefront featuring smart catalog filters and product cards.",
    radarCalibrate: false,
    available: true,
  },
  atelier_restaurant: {
    src: "/media/atelier-restaurant/Screenshot%20(220).png",
    alt: "Atelier Restaurant culinary showcase hero and reservation experience",
    aspect: "16/10",
    fit: "cover",
    position: "center",
    priority: "low",
    title: "Atelier Restaurant",
    year: "2026",
    category: "Commercial Web",
    caption: "Hospitality dining monograph with structured menus and reservation flow.",
    radarCalibrate: false,
    available: true,
  },
  elara_properties: {
    src: "/media/elara-properties/Elara%20Properties.jpeg",
    alt: "Elara Properties real estate architectural listing showcase hero",
    aspect: "16/10",
    fit: "cover",
    position: "top",
    priority: "low",
    title: "Elara Properties",
    year: "2026",
    category: "Commercial Web",
    caption: "Residential listing index built around architectural elevation clarity.",
    radarCalibrate: true,
    available: true,
  },
  portrait: {
    src: "/assets/aistudio/Man_wearing_glasses_and_jacket_202608082322_ed67f988.jpeg",
    alt: "Portrait of Ram Maharaj wearing clear-framed glasses and a black jacket",
    aspect: "3/4",
    fit: "cover",
    position: "top",
    priority: "low",
    title: "Ram Maharaj",
    year: "2026",
    category: "Open science and research",
    caption: "AI engineer and Space Science student based in Karachi, Pakistan.",
    radarCalibrate: false,
    available: true,
  },
};

export const SLUG_TO_MEDIA_KEY: Record<string, MediaAssetKey> = {
  omniparser: "omniparser",
  "reliefgrid-ai": "reliefgrid_ai",
  "zero-variance-fin": "zero_variance_fin",
  "turphene-interiors": "turphene_interiors",
  "al-faraz-furniture": "al_faraz_furniture",
  "apex-launch": "apex_launch",
  "atelier-restaurant": "atelier_restaurant",
  "elara-properties": "elara_properties",
};
