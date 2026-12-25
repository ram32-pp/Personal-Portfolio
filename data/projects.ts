import type { ClaroCorridor, ProjectItem } from "@/types/portfolio";

export const CLARO_CORRIDORS: ClaroCorridor[] = [
  {
    id: "jamshoro-karachi",
    name: "Jamshoro–Karachi 500 kV",
    code: "COR-01",
    coords: "25.4304° N · 68.2802° E → 24.8607° N · 67.0011° E",
    assetClass: "Transmission",
    seed: 104,
    relativeScaleNote: "Relative Displacement (Illustrative Preview)",
    caption:
      "Primary extra-high-voltage transmission spine traversing arid alluvial plains and coastal margins.",
  },
  {
    id: "dhabeji-bin-qasim",
    name: "Dhabeji–Bin Qasim 132 kV",
    code: "COR-02",
    coords: "24.8012° N · 67.5089° E → 24.7860° N · 67.3504° E",
    assetClass: "Grid",
    seed: 217,
    relativeScaleNote: "Relative Displacement (Illustrative Preview)",
    caption:
      "Industrial coastal corridor exposed to tidal moisture, salt crust variation, and reclaimed fill settlement.",
  },
  {
    id: "rohri-canal",
    name: "Rohri Canal Embankments",
    code: "COR-03",
    coords: "26.7094° N · 68.1205° E",
    assetClass: "Hydraulic",
    seed: 339,
    relativeScaleNote: "Relative Displacement (Illustrative Preview)",
    caption:
      "Long-span irrigation embankment screening focused on seasonal soil-moisture shifts and slope creep.",
  },
  {
    id: "jhimpir-gharo",
    name: "Jhimpir–Gharo Wind Corridor",
    code: "COR-04",
    coords: "25.0238° N · 68.0156° E",
    assetClass: "Wind",
    seed: 482,
    relativeScaleNote: "Relative Displacement (Illustrative Preview)",
    caption:
      "Semi-arid ridge corridor housing utility-scale wind turbine foundations and collector substations.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "claro",
    index: "01",
    title: "Claro",
    subtitle: "Spaceborne infrastructure diagnostic platform",
    kind: "ai-systems",
    year: "2026",
    status: "Shortlisted · ORIC Pitch",
    role: "Lead System Architect & Developer",
    featuredTier: "flagship",
    radarBand: "S1-IW-SLC / S2-L2A · EPSG:4326",
    artifact: "claro-scrubber",
    hasSchematic: true,
    cursorHint: "DRAG",
    optionalMedia: {
      webm: "/media/claro.webm",
      poster: "/media/claro.webp",
      alt: "Claro Sentinel-1 InSAR and Sentinel-2 optical corridor comparison",
    },
    tags: ["Sentinel-1 InSAR", "Sentinel-2", "GeoJSON", "Python", "Next.js"],
    executiveSummary:
      "Screens satellite data for ground movement near power lines and canals, and flags what to inspect first.",
    contextProblem: [
      "Critical energy and hydraulic infrastructure spans hundreds of kilometers across terrain where manual ground surveys are expensive, infrequent, and slow to catch early surface movement.",
      "Claro evolved directly from the SindhORB prototype (deployed on Streamlit) into a focused diagnostic workflow pitched to ORIC and shortlisted at the Sindh Youth Innovation & Incubation Competition in November 2026.",
    ],
    engineeringDecisions: [
      "Defined corridor Areas of Interest as strict GeoJSON polygons so Sentinel-1 SLC jobs dispatched through ASF HyP3 and Sentinel-2 surface reflectance pulls in Google Earth Engine share identical spatial bounds.",
      "Separated interferometric phase generation inside reproducible Jupyter notebooks from the lightweight static corridor viewer so reviewers can inspect findings rapidly without running compute locally.",
      "Paired optical context directly beneath wrapped-phase overlays using a split scrubber so terrain geometry stays legible while deformation gradients are screened.",
    ],
    caseStudy: {
      problem:
        "Critical power lines and canal embankments stretch across hundreds of kilometers where infrequent ground surveys can miss early surface movement.",
      whatIBuilt:
        "A corridor screening workflow combining GeoJSON Areas of Interest, Sentinel-1 IW SLC requests via ASF HyP3, Sentinel-2 L2A imagery via Google Earth Engine, Jupyter notebooks, and a static Next.js corridor viewer evolved from the SindhORB Streamlit prototype.",
      keyDecision:
        "Separated interferometric phase generation inside reproducible notebooks from the lightweight web viewer so reviewers can inspect corridors without running satellite processing locally.",
      result:
        "Pitched to ORIC and shortlisted at the Sindh Youth Innovation & Incubation Competition (Nov 2026).",
      limits:
        "InSAR flags surface movement for field inspection; it does not confirm structural damage. Preview imagery uses illustrative demo screening data, and no live deployment URL is configured in this repository yet.",
    },
    specs: [
      { key: "ORIGIN", value: "Evolved from SindhORB (Streamlit prototype)" },
      {
        key: "RECOGNITION",
        value:
          "Pitched to ORIC · Shortlisted, Sindh Youth Innovation & Incubation Competition (Nov 2026)",
      },
      { key: "SAR PIPELINE", value: "Sentinel-1 IW SLC via ASF HyP3" },
      { key: "OPTICAL PIPELINE", value: "Sentinel-2 L2A via Google Earth Engine" },
      { key: "SPATIAL FORMAT", value: "GeoJSON AOI Polygons · EPSG:4326" },
      { key: "PROCESSING", value: "Python, Jupyter Notebook, Fusion & Screening" },
      { key: "INTERFACE", value: "Static Next.js Corridor UI" },
      {
        key: "SCOPE NOTE",
        value:
          "InSAR flags surface movement for field inspection. It does not confirm structural damage.",
      },
      { key: "PREVIEW DATA", value: "Demo screening · illustrative data" },
    ],
    schematic: {
      caption: "Claro dual-sensor Earth observation screening pipeline",
      nodes: [
        {
          id: "aoi",
          label: "Target IPP GeoJSON",
          sublabel: "Corridor AOI Polygons",
          x: 40,
          y: 130,
          w: 185,
          h: 92,
        },
        {
          id: "s1",
          label: "Sentinel-1 · ASF HyP3",
          sublabel: "InSAR SLC Interferogram",
          x: 285,
          y: 55,
          w: 195,
          h: 92,
        },
        {
          id: "s2",
          label: "Sentinel-2 · Earth Engine",
          sublabel: "Multispectral L2A",
          x: 285,
          y: 205,
          w: 195,
          h: 92,
        },
        {
          id: "proc",
          label: "Jupyter Processing",
          sublabel: "Fusion & Screening",
          x: 535,
          y: 130,
          w: 185,
          h: 92,
          accent: true,
        },
        {
          id: "ui",
          label: "Static Corridor UI",
          sublabel: "Streamlit → Web App",
          x: 775,
          y: 130,
          w: 185,
          h: 92,
        },
      ],
      edges: [
        { from: "aoi", to: "s1", label: "AOI" },
        { from: "aoi", to: "s2", label: "AOI" },
        { from: "s1", to: "proc", label: "PHASE" },
        { from: "s2", to: "proc", label: "RGB" },
        { from: "proc", to: "ui", label: "LAYERS" },
      ],
    },
  },
  {
    slug: "omniparser",
    index: "02",
    title: "OmniParser",
    subtitle: "Multimodal AI data intake & schema validation platform",
    kind: "ai-systems",
    year: "2026",
    status: "Active Portfolio Showcase",
    role: "Full-Stack AI Engineer",
    featuredTier: "primary",
    radarBand: "JSON-SCHEMA v1.0 · MM-LLM",
    artifact: "omniparser-scrubber",
    hasSchematic: true,
    cursorHint: "DRAG",
    optionalMedia: {
      webm: "/media/omniparser.webm",
      poster: "/media/omniparser.webp",
      alt: "OmniParser unstructured intake to structured JSON and table extraction",
    },
    tags: ["Next.js", "Supabase", "Multimodal LLMs", "TypeScript", "JSON Schema"],
    executiveSummary:
      "Converts unstructured notes, invoices, and operational logs into typed, schema-validated JSON and tabular exports ready for downstream systems.",
    contextProblem: [
      "Operations and finance teams regularly receive messy source artifacts—scanned invoices, handwritten field observations, and free-form shift notes—that resist brittle regex templates.",
      "OmniParser bridges that gap with a disciplined extraction pipeline that pairs multimodal model parsing with strict post-extraction schema checks before anything enters storage.",
    ],
    engineeringDecisions: [
      "Isolated model output behind deterministic JSON Schema validation so malformed keys or type mismatches surface immediately rather than silently corrupting downstream tables.",
      "Built the public portfolio demonstration purely client-side across representative intake samples so visitors can scrub between raw input and structured JSON/Table views instantaneously with zero API cost.",
      "Stored validated documents and audit metadata in Supabase for clean querying and repeatable tabular export.",
    ],
    caseStudy: {
      problem:
        "Operations and finance teams receive messy invoices, field observations, and shift notes that break brittle regex templates.",
      whatIBuilt:
        "A multimodal extraction pipeline backed by JSON Schema validation and Supabase (PostgreSQL) storage, outputting typed JSON and structured tables. The public demo runs client-side on sample Invoice, Field Log, and Ops Note records.",
      keyDecision:
        "Placed deterministic JSON Schema validation between model output and database storage so malformed keys or type mismatches surface immediately instead of corrupting tables.",
      result:
        "Active portfolio showcase with instant, zero-API-cost JSON and table comparison.",
      limits:
        "The public interactive demo uses fixed sample records rather than live file uploads, WhatsApp thread parsing, PDF ingestion, or live model calls.",
    },
    specs: [
      { key: "INPUTS", value: "Field notes, scanned invoices, operational logs" },
      { key: "EXTRACTION", value: "Multimodal LLM field & line-item parsing" },
      { key: "VALIDATION", value: "Typed JSON Schema enforcement prior to save" },
      { key: "STORAGE", value: "Supabase (PostgreSQL)" },
      { key: "EXPORTS", value: "Validated JSON & structured tabular views" },
      { key: "DEMO MODE", value: "Zero-cost deterministic client-side scrubber" },
    ],
    schematic: {
      caption: "OmniParser intake extraction and typed validation flow",
      nodes: [
        {
          id: "intake",
          label: "Unstructured Intake",
          sublabel: "Notes / Invoices / Logs",
          x: 40,
          y: 130,
          w: 185,
          h: 92,
        },
        {
          id: "llm",
          label: "Multimodal LLM",
          sublabel: "Field & Table Extraction",
          x: 285,
          y: 130,
          w: 195,
          h: 92,
          accent: true,
        },
        {
          id: "validate",
          label: "Schema Validation",
          sublabel: "Supabase + Typed Checks",
          x: 535,
          y: 130,
          w: 185,
          h: 92,
        },
        {
          id: "export",
          label: "Clean Exports",
          sublabel: "Validated JSON & Table",
          x: 775,
          y: 130,
          w: 185,
          h: 92,
        },
      ],
      edges: [
        { from: "intake", to: "llm", label: "RAW" },
        { from: "llm", to: "validate", label: "DRAFT" },
        { from: "validate", to: "export", label: "VALID" },
      ],
    },
  },
  {
    slug: "reliefgrid-ai",
    index: "03",
    title: "ReliefGrid-AI",
    subtitle: "Multi-dialect disaster relief & emergency triage dashboard",
    kind: "ai-systems",
    year: "2026",
    status: "Regional Qualifier",
    role: "Architecture, Research & Testing Lead",
    featuredTier: "primary",
    radarBand: "POSTGIS · VOICE / TEXT / LOC",
    artifact: "reliefgrid-visual",
    hasSchematic: true,
    cursorHint: "INSPECT",
    optionalMedia: {
      webm: "/media/reliefgrid-ai.webm",
      poster: "/media/reliefgrid-ai.webp",
      alt: "ReliefGrid-AI voice, text, and location emergency triage map wireframe",
    },
    tags: ["Next.js 15", "FastAPI", "PostGIS", "Redis", "Socket.IO", "Gemini 2.5 Flash"],
    executiveSummary:
      "Real-time emergency triage console built for low-bandwidth, multi-dialect crisis reporting verified strictly through voice, text, and location signals.",
    contextProblem: [
      "During regional floods and emergencies, distress calls arrive across multiple local dialects over strained connections where heavy media uploads fail.",
      "ReliefGrid-AI prioritizes rapid intake and dispatcher clarity using voice, text, and location verification only—reducing friction for citizens while keeping spatial triage queues structured for responders.",
    ],
    engineeringDecisions: [
      "Standardized verification around three lightweight channels—voice, text, and GPS location—to keep intake resilient on constrained networks.",
      "Paired FastAPI and Gemini 2.5 Flash for multi-dialect parsing and urgency classification with PostgreSQL/PostGIS for geo-indexed lookup and Redis + Socket.IO for low-latency live console updates.",
      "Separated regional triage states clearly (`VERIFIED · VOICE+LOC`, `TRIAGED · TEXT+LOC`, `QUEUED · VOICE`) so dispatch teams never rely on ambiguous color alone.",
    ],
    caseStudy: {
      problem:
        "During regional floods and emergencies, distress reports arrive across strained connections where heavy media uploads often fail.",
      whatIBuilt:
        "A real-time dispatch console built in a two-person team with Next.js 15, FastAPI, Gemini 2.5 Flash, PostgreSQL/PostGIS, Redis, and Socket.IO using voice, text, and location signals only.",
      keyDecision:
        "Standardized intake on three lightweight channels—voice, text, and GPS location—with explicit text triage states so responders never rely on ambiguous color alone.",
      result:
        "Reached the regional round of the Alibaba Cloud AI Hackathon Pakistan 2026.",
      limits:
        "Only three verification channels (voice, text, and location) exist in this portfolio representation; image and video verification are excluded.",
    },
    collaborationNote:
      "Co-designed in a two-person team. System architecture, research, and verification testing led by Ram Maharaj; initial frontend and backend scaffold built collaboratively with a hackathon teammate.",
    specs: [
      {
        key: "RECOGNITION",
        value: "Regional round, Alibaba Cloud AI Hackathon Pakistan 2026",
      },
      { key: "VERIFICATION", value: "Voice, text, and location signals only" },
      { key: "FRONTEND", value: "Next.js 15 real-time dispatch console" },
      { key: "BACKEND", value: "FastAPI · Gemini 2.5 Flash triage engine" },
      { key: "DATA LAYER", value: "PostgreSQL / PostGIS · Redis" },
      { key: "TRANSPORT", value: "Socket.IO live event updates" },
    ],
    schematic: {
      caption: "ReliefGrid-AI voice, text, and location triage architecture",
      nodes: [
        {
          id: "input",
          label: "Voice / Text / Location",
          sublabel: "Multi-Dialect Citizen Input",
          x: 40,
          y: 130,
          w: 190,
          h: 92,
        },
        {
          id: "triage",
          label: "FastAPI + Gemini 2.5 Flash",
          sublabel: "Urgency & Dialect Triage",
          x: 285,
          y: 130,
          w: 195,
          h: 92,
          accent: true,
        },
        {
          id: "store",
          label: "PostGIS + Redis",
          sublabel: "Geo-Indexed State Store",
          x: 535,
          y: 130,
          w: 185,
          h: 92,
        },
        {
          id: "dispatch",
          label: "Socket.IO Dispatch",
          sublabel: "Live Next.js 15 Console",
          x: 775,
          y: 130,
          w: 185,
          h: 92,
        },
      ],
      edges: [
        { from: "input", to: "triage", label: "SIGNAL" },
        { from: "triage", to: "store", label: "GEO" },
        { from: "store", to: "dispatch", label: "WS" },
      ],
    },
  },
  {
    slug: "zero-variance-fin",
    index: "04",
    title: "Financial Statement Generator",
    legacyName: "zero_variance_fin",
    subtitle: "Reads listed manufacturers’ financial statement PDFs and writes formula-ready Excel workbooks.",
    kind: "ai-systems",
    year: "2026",
    status: "Automated pipeline",
    role: "Automation & Python Engineer",
    featuredTier: "wide",
    radarBand: "OPENPYXL · .XLSM / .XLSX",
    artifact: "zero-variance-diff",
    hasSchematic: true,
    cursorHint: "SCHEMATIC",
    optionalMedia: {
      webm: "/media/zero-variance-fin.webm",
      poster: "/media/zero-variance-fin.webp",
      alt: "Financial Statement Generator International model and Commercial model Excel template switcher",
    },
    tags: ["Python", "Gemini Vision API", "openpyxl", "Excel/VBA replacement", "PDF parsing"],
    executiveSummary:
      "Reads listed manufacturers’ financial statement PDFs and writes formula-ready Excel workbooks.",
    contextProblem: [
      "Analysts frequently transcribe multi-page financial statement PDFs manually into strict workbook templates, creating formatting drift and reconciliation friction between international and local reporting formats.",
      "Financial Statement Generator replaces a legacy Excel/VBA workflow while keeping output structure strictly separated across distinct currency and template regimes.",
    ],
    engineeringDecisions: [
      "Used the Gemini Vision API in Python to extract hierarchical line items while preserving row-level relationships prior to workbook writing.",
      "Enforced an explicit format router dividing output into `International_Model` (USD / international structure) and `Commercial_Model` (PKR / Pakistan commercial structure) so formulas and sheet styling never bleed between standards.",
      "Generated native formula-ready `.xlsm` / `.xlsx` workbooks through openpyxl so finance teams keep working inside familiar spreadsheet tooling.",
    ],
    caseStudy: {
      problem:
        "Analysts transcribe multi-page financial statement PDFs manually into strict workbook templates, creating formatting drift between international (USD) and local commercial (PKR) formats.",
      whatIBuilt:
        "A Python automation pipeline using the Gemini Vision API and openpyxl that extracts line items from listed manufacturers’ PDFs and writes formula-ready `.xlsm` / `.xlsx` workbooks, replacing a legacy Excel/VBA workflow.",
      keyDecision:
        "Enforced an explicit format router splitting International_Model (USD) and Commercial_Model (PKR) outputs so formulas and styling never bleed between reporting standards.",
      result:
        "Automated dual-template Excel workbook generation inside analysts’ existing spreadsheet tooling.",
      limits:
        "The public preview renders an illustrative USD sample with fictional figures (and schema-only PKR mapping). The original screenshot is held hidden because it displays local Windows D:\\ paths.",
    },
    specs: [
      { key: "INPUT", value: "Listed manufacturers’ financial statement PDFs" },
      { key: "EXTRACTION", value: "Python + Gemini Vision API line-item parsing" },
      { key: "OUTPUT A", value: "International model (USD · .xlsm / .xlsx)" },
      { key: "OUTPUT B", value: "Commercial model (PKR · .xlsm / .xlsx)" },
      { key: "WORKBOOK ENGINE", value: "openpyxl formula writer (replaces legacy Excel/VBA workflow)" },
      { key: "LEGACY NAME", value: "zero_variance_fin" },
      { key: "SAMPLE NOTE", value: "Illustrative sample. Fictional figures." },
    ],
    schematic: {
      caption: "Financial Statement Generator PDF extraction and dual-template routing",
      nodes: [
        {
          id: "pdf",
          label: "Corporate Financial PDF",
          sublabel: "Unstructured Statements",
          x: 40,
          y: 130,
          w: 185,
          h: 92,
        },
        {
          id: "vision",
          label: "Python + Gemini Vision",
          sublabel: "Line-Item Extraction",
          x: 285,
          y: 130,
          w: 195,
          h: 92,
          accent: true,
        },
        {
          id: "router",
          label: "Format Router",
          sublabel: "Currency & Template Split",
          x: 535,
          y: 130,
          w: 185,
          h: 92,
        },
        {
          id: "intl",
          label: "International_Model",
          sublabel: "USD · .xlsm / .xlsx",
          x: 775,
          y: 55,
          w: 185,
          h: 92,
        },
        {
          id: "comm",
          label: "Commercial_Model",
          sublabel: "PKR · .xlsm / .xlsx",
          x: 775,
          y: 205,
          w: 185,
          h: 92,
        },
      ],
      edges: [
        { from: "pdf", to: "vision", label: "PAGES" },
        { from: "vision", to: "router", label: "ROWS" },
        { from: "router", to: "intl", label: "USD" },
        { from: "router", to: "comm", label: "PKR" },
      ],
    },
  },
  {
    slug: "apex-launch",
    index: "05",
    title: "Apex Launch",
    subtitle: "Interactive 3D hardware product storefront",
    kind: "commercial-web",
    year: "2026",
    status: "Concept",
    role: "Design & Frontend Engineer",
    featuredTier: "archive",
    radarBand: "WEBGL STAGE · NEXT.JS",
    artifact: "commercial-plate",
    hasSchematic: false,
    cursorHint: "OPEN DOSSIER",
    plateVariant: "apex",
    optionalMedia: {
      poster: "/media/apex-launch.webp",
      alt: "Apex Launch hardware storefront editorial plate",
    },
    tags: ["Next.js", "Hardware Storefront", "3D Product Stage", "Motion"],
    executiveSummary:
      "Startup hardware storefront featuring interactive 3D product visualization and restrained editorial launch storytelling.",
    contextProblem: [
      "Early hardware launches need technical credibility and visual clarity without overwhelming visitors with bloated marketing funnels.",
    ],
    engineeringDecisions: [
      "Structured the landing flow around a stark product stage, clean spec cadence, and uncluttered conversion paths.",
      "Balanced motion timing and typographic hierarchy so hardware geometry stays the sole visual anchor.",
    ],
    specs: [
      { key: "DISCIPLINE", value: "Commercial Web · Hardware Launch" },
      { key: "FOCUS", value: "Interactive 3D visualization & launch storytelling" },
      { key: "STACK", value: "Next.js, Tailwind CSS, responsive type" },
      { key: "DELIVERABLE", value: "Editorial storefront & launch architecture" },
    ],
  },
  {
    slug: "atelier-restaurant",
    index: "06",
    title: "Atelier Restaurant",
    subtitle: "Hospitality identity & reservation discovery site",
    kind: "commercial-web",
    year: "2026",
    status: "Concept",
    role: "Design & Frontend Engineer",
    featuredTier: "archive",
    radarBand: "EDITORIAL · HOSPITALITY",
    artifact: "commercial-plate",
    hasSchematic: false,
    cursorHint: "OPEN DOSSIER",
    plateVariant: "atelier",
    optionalMedia: {
      poster: "/media/atelier-restaurant.webp",
      alt: "Atelier Restaurant editorial hospitality plate",
    },
    tags: ["Next.js", "Hospitality", "Typography", "Reservations"],
    executiveSummary:
      "Hospitality website built around atmosphere, crisp menu hierarchy, and uncluttered reservation discovery.",
    contextProblem: [
      "Many dining websites bury menus and reservation details beneath slow PDFs and heavy carousels.",
    ],
    engineeringDecisions: [
      "Crafted a calm serif-led menu rhythm separated by thin hairline rules for rapid reading on mobile and desktop.",
      "Kept booking calls-to-action direct and quiet across every section transition.",
    ],
    specs: [
      { key: "DISCIPLINE", value: "Commercial Web · Hospitality" },
      { key: "FOCUS", value: "Menu hierarchy, atmosphere, direct booking flow" },
      { key: "STACK", value: "Next.js, Tailwind CSS, static-first delivery" },
      { key: "DELIVERABLE", value: "Responsive hospitality site & menu layout" },
    ],
  },
  {
    slug: "elara-properties",
    index: "07",
    title: "Elara Properties",
    subtitle: "High-contrast architectural real estate showcase",
    kind: "commercial-web",
    year: "2026",
    status: "Concept",
    role: "Design & Frontend Engineer",
    featuredTier: "archive",
    radarBand: "GRID · REAL ESTATE",
    artifact: "commercial-plate",
    hasSchematic: false,
    cursorHint: "OPEN DOSSIER",
    plateVariant: "elara",
    optionalMedia: {
      poster: "/media/elara-properties.webp",
      alt: "Elara Properties architectural showcase plate",
    },
    tags: ["Next.js", "Real Estate", "Listing Hierarchy", "Editorial"],
    executiveSummary:
      "Real estate showcase emphasizing high-contrast architectural composition, clean listing hierarchy, and editorial restraint.",
    contextProblem: [
      "Property portals often crowd architectural photography with competing badges, popups, and dense filter clutter.",
    ],
    engineeringDecisions: [
      "Anchored listings on generous architectural framing and crisp typographic metadata aligned on tabular grids.",
      "Streamlined inquiry paths so prospective buyers move smoothly from visual inspection to consultation.",
    ],
    specs: [
      { key: "DISCIPLINE", value: "Commercial Web · Real Estate" },
      { key: "FOCUS", value: "Architectural framing & listing clarity" },
      { key: "STACK", value: "Next.js, Tailwind CSS, SEO metadata" },
      { key: "DELIVERABLE", value: "Showcase web platform & property index" },
    ],
  },
  {
    slug: "turphene-interiors",
    index: "08",
    title: "Turphene Interiors",
    subtitle: "Interior design studio monograph & portfolio",
    kind: "commercial-web",
    year: "2026",
    status: "Concept",
    role: "Design & Frontend Engineer",
    featuredTier: "archive",
    radarBand: "PROPORTION · STUDIO",
    artifact: "commercial-plate",
    hasSchematic: false,
    cursorHint: "OPEN DOSSIER",
    plateVariant: "turphene",
    optionalMedia: {
      poster: "/media/turphene-interiors.webp",
      alt: "Turphene Interiors studio composition plate",
    },
    tags: ["Next.js", "Interior Studio", "Editorial Pacing", "Portfolio"],
    executiveSummary:
      "Interior design studio website paced around quiet gallery spacing, project storytelling, and visual balance.",
    contextProblem: [
      "Interior design portfolios require unhurried spacing so materiality, light, and proportion speak before copy.",
    ],
    engineeringDecisions: [
      "Organized case presentations with balanced proportion blocks, restrained captions, and deliberate white space.",
      "Tuned responsive breakpoints so editorial spreads maintain rhythm from mobile through wide studio monitors.",
    ],
    specs: [
      { key: "DISCIPLINE", value: "Commercial Web · Interior Design" },
      { key: "FOCUS", value: "Gallery pacing & spatial storytelling" },
      { key: "STACK", value: "Next.js, Tailwind CSS, Motion" },
      { key: "DELIVERABLE", value: "Custom studio portfolio system" },
    ],
  },
  {
    slug: "al-faraz-furniture",
    index: "09",
    title: "Al-Faraz Furniture",
    subtitle: "Structured commercial furniture catalog & storefront",
    kind: "commercial-web",
    year: "2026",
    status: "Concept",
    role: "Design & Frontend Engineer",
    featuredTier: "archive",
    radarBand: "CATALOG · COMMERCE",
    artifact: "commercial-plate",
    hasSchematic: false,
    cursorHint: "OPEN DOSSIER",
    plateVariant: "alfaraz",
    optionalMedia: {
      poster: "/media/al-faraz-furniture.webp",
      alt: "Al-Faraz Furniture catalog silhouette plate",
    },
    tags: ["Next.js", "Furniture", "Catalog UX", "Commercial"],
    executiveSummary:
      "Commercial furniture catalog and storefront emphasizing clear silhouette legibility and structured browsing.",
    contextProblem: [
      "Large furniture catalogs lose clarity when dimensions, silhouettes, and category pathways fight for attention.",
    ],
    engineeringDecisions: [
      "Applied consistent orthogonal grid ticks and clear visual hierarchy so pieces compare cleanly across categories.",
      "Kept browsing fast and lightweight across mobile networks with static-first rendering.",
    ],
    specs: [
      { key: "DISCIPLINE", value: "Commercial Web · Furniture Retail" },
      { key: "FOCUS", value: "Silhouette legibility & catalog structure" },
      { key: "STACK", value: "Next.js, Tailwind CSS, structured catalog UI" },
      { key: "DELIVERABLE", value: "Responsive storefront & browsing architecture" },
    ],
  },
  {
    slug: "spectral-hubble-calc",
    index: "10",
    title: "Astronomical Spectral and Hubble Calculator",
    subtitle: "C++ OOP utility for spectral & redshift relation analysis",
    kind: "lab",
    year: "2026",
    status: "Lab Utility",
    role: "Author",
    featuredTier: "lab",
    radarBand: "C++ OOP · ASTROPHYSICS",
    artifact: "lab-code-plate",
    hasSchematic: false,
    cursorHint: "INSPECT",
    tags: ["C++", "OOP", "Dynamic Memory", "File Logging", "Astrophysics"],
    executiveSummary:
      "C++ Object-Oriented Programming utility for spectral calculations and Hubble relation analysis featuring dynamic memory allocation and automated file logging.",
    contextProblem: [
      "Built as a focused scientific computing utility to compute spectral shifts and Hubble recession estimates cleanly with repeatable output records.",
    ],
    engineeringDecisions: [
      "Encapsulated spectral records and Hubble relation calculations in dedicated C++ classes with explicit dynamic memory management.",
      "Added automated structured file logging so calculation runs remain auditable across multiple input sets.",
    ],
    specs: [
      { key: "LANGUAGE", value: "C++ (Object-Oriented Programming)" },
      { key: "MEMORY", value: "Explicit dynamic memory allocation" },
      { key: "COMPUTATION", value: "Spectral calculations & Hubble relation analysis" },
      { key: "OUTPUT", value: "Automated file logging" },
    ],
  },
];

export const FLAGSHIP_PROJECT = PROJECTS[0];
export const OMNIPARSER_PROJECT = PROJECTS[1];
export const RELIEFGRID_PROJECT = PROJECTS[2];
export const ZERO_VARIANCE_PROJECT = PROJECTS[3];
export const COMMERCIAL_PROJECTS = PROJECTS.filter(
  (p) => p.kind === "commercial-web"
);
export const LAB_PROJECT = PROJECTS.find((p) => p.kind === "lab")!;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): ProjectItem {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) return PROJECTS[0];
  return PROJECTS[(index + 1) % PROJECTS.length];
}
