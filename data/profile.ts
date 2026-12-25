import type {
  CapabilitySpecItem,
  CredentialItem,
  DispatchEntry,
} from "@/types/portfolio";

/**
 * Education is now listed directly in CREDENTIALS in exact requested order.
 * Kept false here to prevent rendering a duplicate university row.
 */
export const SHOW_UNIVERSITY_DETAILS = false;

export const SITE_PROFILE = {
  publicName: "Ram Maharaj",
  legalName: "Ram Das",
  roleTitle: "AI Engineer",
  availability:
    "Open to AI engineering roles, open-science collaborations and scoped automation projects.",
  city: "Karachi, Pakistan",
  coordinates: "24.8607° N · 67.0011° E",
  timezone: "Asia/Karachi",
  domain: "[YOUR_DOMAIN]",
  email: "maharajram32@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/rammaharaj",
  githubUrl: "[YOUR_GITHUB_URL]",
  upworkUrl: "[YOUR_UPWORK_URL]",
  fiverrUrl: "[YOUR_FIVERR_URL]",
  cvPdfPath: "[YOUR_CV_PDF_PATH]",
  cvMetaNote: "Ram Maharaj — Resume PDF",
  legalContactNote:
    "Invoices and contracts are issued under my legal name, Ram Das.",
  legalBarText: "© 2026 Ram Maharaj",
  educationRecord: {
    year: "Expected 2028",
    title: "BS Space Science and Technology",
    issuer: "University of Karachi",
  },
} as const;

export const HERO_DISCIPLINES = [
  "SATELLITE INSAR",
  "MULTIMODAL AI",
  "NEXT.JS / FASTAPI",
  "POSTGIS",
  "BUSINESS WEBSITES",
] as const;

export const CAPABILITY_SPECS: CapabilitySpecItem[] = [
  {
    index: "01",
    title: "AI web apps",
    summary:
      "Real-time apps, AI dashboards, multimodal interfaces, authentication, databases and APIs.",
    stack:
      "Next.js, TypeScript, FastAPI, Supabase, PostgreSQL/PostGIS, Redis, Socket.IO, Gemini API",
    idealFor: "Founders, early-stage startups, operations teams",
    deliverable: "Deployed web app, clean repository, deployment setup",
    relevantProjects: [
      { label: "Claro", slug: "claro" },
      { label: "ReliefGrid-AI", slug: "reliefgrid-ai" },
      { label: "OmniParser", slug: "omniparser" },
    ],
  },
  {
    index: "02",
    title: "Document and workflow automation",
    summary:
      "Turns PDFs, invoices and logs into validated data, Excel workbooks and repeatable workflows.",
    stack: "Python, Gemini Vision, OpenRouter, n8n, Make.com, openpyxl",
    idealFor: "Finance, logistics, research, data-heavy teams",
    deliverable: "Repeatable pipeline, validation checks, handoff notes",
    relevantProjects: [
      { label: "Financial Statement Generator", slug: "zero-variance-fin" },
      { label: "OmniParser", slug: "omniparser" },
    ],
  },
  {
    index: "03",
    title: "Business websites",
    summary: "Brand sites, storefronts, hospitality and real estate showcases.",
    stack: "Next.js, Tailwind CSS, Motion, SEO",
    idealFor: "Studios, SMBs, product launches",
    deliverable: "Custom design that loads quickly and is easy to update",
    relevantProjects: [
      { label: "Apex Launch", slug: "apex-launch" },
      { label: "Atelier Restaurant", slug: "atelier-restaurant" },
      { label: "Elara Properties", slug: "elara-properties" },
      { label: "Turphene Interiors", slug: "turphene-interiors" },
      { label: "Al-Faraz Furniture", slug: "al-faraz-furniture" },
    ],
  },
];

export const DISPATCH_ENTRIES: DispatchEntry[] = [
  {
    title: "Pulsarium",
    role: "Science Communication",
    meta: "YouTube · Facebook",
    description:
      "Independent science platform producing documentary-style, high-contrast visual explainers across astrophysics, quantum mechanics, cosmology, and space exploration.",
  },
  {
    title: "Space Generation Advisory Council",
    role: "Membership",
    meta: "SGAC",
    description:
      "Member of the Space Generation Advisory Council, engaging with global space science, Earth observation, and policy discussions.",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    year: "Expected 2028",
    title: "BS Space Science and Technology",
    issuer: "University of Karachi",
  },
  {
    year: "2026",
    title: "NASA Open Science Curriculum",
    issuer: "NASA",
  },
  {
    year: "2026",
    title: "Google AI Professional Certificate",
    issuer: "Coursera",
  },
  {
    year: "2026",
    title: "Generative AI Engineering and Mastermind",
    issuer: "Outskill",
  },
  {
    year: "2025",
    title: "Rocket Science 101 Specialization",
    issuer: "University of Michigan",
  },
  {
    year: "2025",
    title: "AI for Everyone",
    issuer: "DeepLearning.AI",
  },
  {
    year: "2026",
    title: "McKinsey Forward Program",
    issuer: "McKinsey & Company",
  },
  {
    year: "2025",
    title: "Google IT Support Professional Certificate",
    issuer: "Google / Coursera",
  },
];

export function buildPersonJsonLd() {
  const sameAs: string[] = [SITE_PROFILE.linkedinUrl];
  if (
    !SITE_PROFILE.githubUrl.startsWith("[") &&
    SITE_PROFILE.githubUrl.startsWith("http")
  ) {
    sameAs.push(SITE_PROFILE.githubUrl);
  }

  const hasValidDomain =
    !SITE_PROFILE.domain.startsWith("[") &&
    (SITE_PROFILE.domain.startsWith("https://") ||
      SITE_PROFILE.domain.startsWith("http://"));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_PROFILE.publicName,
    jobTitle: SITE_PROFILE.roleTitle,
    ...(hasValidDomain ? { url: SITE_PROFILE.domain } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    sameAs,
  };
}
