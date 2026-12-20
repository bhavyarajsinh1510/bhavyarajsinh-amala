export type ProjectCategory =
  | "All"
  | "Venture"
  | "AI & Systems"
  | "Civic & Infrastructure";

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  roleOrTag: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  architectureNote: string;
  highlights: string[];
  stackTags: string[];
  liveUrl: string;
  githubUrl?: string;
  imageSrc: string;
  imageAlt: string;
}

export interface RecognitionItem {
  id: string;
  category: "DIPLOMACY" | "SCHOLARSHIP" | "WRITING" | "NATIONAL" | "STEM";
  title: string;
  organization: string;
}

export interface ToolkitCard {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export const SITE_CONFIG = {
  brand: "Bhavyarajsinh",
  firstName: "BHAVYARAJSINH",
  lastName: "AMALA",
  initials: "BA",
  fullName: "Bhavyarajsinh Amala",
  badgeRole: "CO-FOUNDER · WORKIVO · AI BUILDER & WRITER",
  email: "bhavyarajamala92@gmail.com",
  githubUrl: "https://github.com/bhavyarajsinh1510",
  linkedinUrl: "",
  xUrl: "",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "workivo",
    index: "01",
    name: "WORKIVO",
    roleOrTag: "Co-Founder · Venture",
    category: "Venture",
    description:
      "A cooperative home-services marketplace in Bengaluru connecting households with verified electricians, plumbers, cooks, and cleaners under upfront pricing, audited living wages, and zero surge fees.",
    architectureNote:
      "Structured around hub-based worker onboarding with government ID verification, skill assessments, and direct digital booking flows powered by Razorpay.",
    highlights: [
      "11 household service categories from Electrical to Deep Cleaning",
      "Verified partner onboarding with identity and skill checks",
      "Cooperative guaranteed pricing with zero surge fees",
    ],
    stackTags: ["Next.js", "TypeScript", "Tailwind CSS", "Razorpay"],
    liveUrl: "https://workivo.in",
    imageSrc: "/projects/workivo.png",
    imageAlt: "Workivo cooperative home-services marketplace interface",
  },
  {
    id: "flomera",
    index: "02",
    name: "FLOMERA",
    roleOrTag: "Real-Time Voice AI",
    category: "AI & Systems",
    description:
      "A voice calling application with live two-way translation and dual captions across Hindi, Kannada, Tamil, Telugu, and Marathi. Translation begins only when both callers agree, with zero call recording.",
    architectureNote:
      "Built for privacy-first multilingual calls with username-based dialing, bidirectional live captioning, and a companion Android APK.",
    highlights: [
      "Bidirectional live translation across 5 Indian languages",
      "Mutual consent gate before translation activates",
      "Zero call recording or audio storage",
    ],
    stackTags: ["Next.js", "TypeScript", "Real-Time Audio", "Android APK"],
    liveUrl: "https://polyglot-one-mauve.vercel.app/",
    imageSrc: "/projects/flomera.png",
    imageAlt: "Flomera live two-way multilingual voice calling interface",
  },
  {
    id: "evalipie",
    index: "03",
    name: "EVALIPIE",
    roleOrTag: "Voice-First Skill Verification",
    category: "AI & Systems",
    description:
      "A WhatsApp-first AI agent for blue-collar workers that turns a regional voice note and a 30-second liveness-checked trade video into a cryptographically signed QR Skill Card matched to fair-wage local jobs.",
    architectureNote:
      "Powered by Gemini 2.5 Flash multimodal rubric scoring with deterministic fallbacks, Haversine hyper-local job matching, Leaflet mapping, and HMAC-SHA256 card seals.",
    highlights: [
      "Voice-note onboarding in Hindi, Kannada, Tamil, and English",
      "30-second liveness-checked video graded on a 5-point safety rubric",
      "Fair Wage Shield alerting workers to underpaid job offers",
    ],
    stackTags: ["Next.js", "TypeScript", "Gemini 2.5 Flash", "Leaflet", "HMAC"],
    liveUrl: "https://www.evalipie.in/",
    githubUrl: "https://github.com/bhavyarajsinh1510/evalipie-hack-1-",
    imageSrc: "/projects/evalipie.png",
    imageAlt: "Evalipie voice-first skill verification interface",
  },
  {
    id: "path",
    index: "04",
    name: "PATH",
    roleOrTag: "Journey Continuity Engine",
    category: "Civic & Infrastructure",
    description:
      "An accessibility intelligence and pedestrian routing platform for Bengaluru and Mumbai that models footpaths as a connected graph—isolating stairs and blocked kerbs so wheelchair users never hit unannounced barriers.",
    architectureNote:
      "Unites three products over one accessibility graph: MapLibre GL continuity routing, an Amazon Bedrock multimodal Vision Studio, and an RBAC city console running Tarjan articulation-bridge analysis.",
    highlights: [
      "Profile-specific routing for manual and powered wheelchairs",
      "0% hard-barrier tolerance across audited Bengaluru & Mumbai corridors",
      "Tarjan bottleneck analysis and 7-factor intervention scoring",
    ],
    stackTags: ["Next.js", "TypeScript", "AWS Bedrock", "DynamoDB", "MapLibre"],
    liveUrl: "https://path-omega-sand.vercel.app/",
    githubUrl: "https://github.com/bhavyarajsinh1510/Path",
    imageSrc: "/projects/path.png",
    imageAlt: "Path accessible pedestrian navigation interface",
  },
  {
    id: "gridguard",
    index: "05",
    name: "GRIDGUARD",
    roleOrTag: "Industrial Microgrid OS",
    category: "Civic & Infrastructure",
    description:
      "An edge-first industrial microgrid operating system built for Indian manufacturing MSMEs to coordinate grid power, solar, battery storage, and diesel backup around factory production priorities.",
    architectureNote:
      "Combines local electrical telemetry with priority-aware load management so precision machinery stays protected from voltage sags and unannounced power cuts.",
    highlights: [
      "Unified coordination across grid, solar, battery storage, and diesel",
      "Priority-aware load shedding for critical factory lines",
      "Built for Indian precision manufacturing MSMEs",
    ],
    stackTags: ["React", "TypeScript", "Edge Telemetry", "Load Control"],
    liveUrl: "https://gridguard-one.vercel.app/",
    imageSrc: "/projects/gridguard.png",
    imageAlt: "GridGuard industrial microgrid intelligence interface",
  },
  {
    id: "civora",
    index: "06",
    name: "CIVORA",
    roleOrTag: "Documentation Repair & MCP",
    category: "AI & Systems",
    description:
      "An open-source onboarding and documentation repair engine that checks repository setup steps against CI configuration, reproduces blockers in an isolated sandbox, and verifies fixes before patching.",
    architectureNote:
      "Built with a FastAPI and SQLAlchemy backend exposing a zero-trust MCP 2.3 server alongside a React/TypeScript workspace backed by PostgreSQL and Redis.",
    highlights: [
      "Drift Radar detecting mismatches between README and CI workflows",
      "Isolated sandbox proof engine testing fixes from a clean environment",
      "Zero-trust MCP 2.3 server blocking unverified commands",
    ],
    stackTags: ["Python", "FastAPI", "MCP 2.3", "React", "PostgreSQL", "Redis"],
    liveUrl: "https://civora-ai-six.vercel.app/",
    githubUrl: "https://github.com/bhavyarajsinh1510/CIVORA",
    imageSrc: "/projects/civora.png",
    imageAlt: "Civora repository documentation verification interface",
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    id: "brasilia",
    category: "DIPLOMACY",
    title: "Diplomatic Invitation for Speech",
    organization: "Indian Embassy, Brasília",
  },
  {
    id: "lumiere",
    category: "SCHOLARSHIP",
    title: "International Excellence Award & $750 Scholarship",
    organization: "Lumiere Education",
  },
  {
    id: "qcec",
    category: "WRITING",
    title: "Silver Award",
    organization: "Queen's Commonwealth Essay Competition",
  },
  {
    id: "monomousumi",
    category: "WRITING",
    title: "International Gold Medal",
    organization: "Creative Writing Competition, Monomousumi",
  },
  {
    id: "spell-well",
    category: "NATIONAL",
    title: "National Runner-Up",
    organization: "Spell Well India",
  },
  {
    id: "stem-quiz",
    category: "STEM",
    title: "2x Semi-Finalist",
    organization: "STEM Quiz India",
  },
];

export const TOOLKIT_CARDS: ToolkitCard[] = [
  {
    index: "01",
    title: "Frontend Systems",
    description:
      "Design-system driven React & Next.js interfaces tuned for clarity and speed.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "02",
    title: "Backend & APIs",
    description:
      "Reliable services, relational data models, and low-latency endpoints.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Redis"],
  },
  {
    index: "03",
    title: "Applied AI & Agents",
    description:
      "Multimodal pipelines, voice verification, and zero-trust MCP workflows.",
    tags: ["Gemini 2.5", "AWS Bedrock", "MCP 2.3"],
  },
  {
    index: "04",
    title: "Civic & Geo Systems",
    description:
      "Accessible pedestrian graphs, street audits, and spatial intelligence.",
    tags: ["MapLibre GL", "Leaflet", "DynamoDB"],
  },
  {
    index: "05",
    title: "Trust & Commerce",
    description:
      "Cooperative marketplace flows, cryptographic QR seals, and digital payments.",
    tags: ["Razorpay", "HMAC-SHA256", "RBAC"],
  },
  {
    index: "06",
    title: "Writing & Diplomacy",
    description:
      "International essay craft, keynote speeches, and clear technical narrative.",
    tags: ["Essays", "Keynote Speaking", "Diplomacy"],
  },
];

export const TICKER_ITEMS = [
  "TYPESCRIPT",
  "NEXT.JS",
  "PYTHON",
  "FASTAPI",
  "POSTGRESQL",
  "REDIS",
  "GEMINI 2.5",
  "AWS BEDROCK",
  "MCP 2.3",
  "MAPLIBRE GL",
];
