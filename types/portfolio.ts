export type SpectrumMode = "optical" | "radar";
export type LensCategory = "all" | "ai-systems" | "commercial-web";
export type ProjectKind = "ai-systems" | "commercial-web" | "lab";
export type ArtifactType =
  | "claro-scrubber"
  | "omniparser-scrubber"
  | "reliefgrid-visual"
  | "zero-variance-diff"
  | "commercial-plate"
  | "lab-code-plate";

export interface SchematicNode {
  id: string;
  label: string;
  sublabel: string;
  /** Normalized coordinates on 1000 × 360 SVG viewBox */
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: boolean;
}

export interface SchematicEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ClaroCorridor {
  id: string;
  name: string;
  code: string;
  coords: string;
  assetClass: "Transmission" | "Grid" | "Hydraulic" | "Wind";
  seed: number;
  relativeScaleNote: string;
  caption: string;
}

export interface SpecRow {
  key: string;
  value: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  legacyName?: string;
  subtitle: string;
  kind: ProjectKind;
  year: string;
  status: string;
  role: string;
  featuredTier: "flagship" | "primary" | "wide" | "archive" | "lab";
  radarBand: string;
  artifact: ArtifactType;
  hasSchematic: boolean;
  cursorHint: string;
  optionalMedia?: {
    webm?: string;
    poster?: string;
    alt: string;
  };
  tags: string[];
  executiveSummary: string;
  contextProblem: string[];
  engineeringDecisions: string[];
  collaborationNote?: string;
  specs: SpecRow[];
  schematic?: {
    caption: string;
    nodes: SchematicNode[];
    edges: SchematicEdge[];
  };
  links?: {
    label: string;
    href: string;
  }[];
  liveUrl?: string;
  caseStudy?: {
    problem: string;
    whatIBuilt: string;
    keyDecision: string;
    result: string;
    limits: string;
  };
  plateVariant?: "apex" | "atelier" | "elara" | "turphene" | "alfaraz";
}

export interface CapabilitySpecItem {
  index: string;
  title: string;
  summary: string;
  stack: string;
  idealFor: string;
  deliverable: string;
  relevantProjects: { label: string; slug: string }[];
}

export interface CredentialItem {
  year: string;
  title: string;
  issuer: string;
}

export interface DispatchEntry {
  title: string;
  role: string;
  description: string;
  meta: string;
}

export type InquiryScope =
  | "AI web app"
  | "Data pipeline"
  | "Business website"
  | "Advisory or other";

export type InquiryTimeline =
  | "Urgent (2–4 weeks)"
  | "Standard (1–2 months)"
  | "Flexible";

export interface InquiryPayload {
  scope: InquiryScope[];
  timeline: InquiryTimeline;
  email: string;
  note: string;
  company_website?: string;
}

export interface InquiryResponse {
  ok: boolean;
  mode?: "sent" | "clipboard";
  error?: string;
  fieldErrors?: Partial<Record<keyof InquiryPayload, string>>;
  formattedBrief?: string;
}
