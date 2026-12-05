export type ProjectCategory = "all" | "fullstack" | "ai" | "platform";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  overview: string;
  problemSolved: string;
  myContribution: string;
  technicalArchitecture: string;
  technologyStack: string[];
  keyEngineeringChallenge: string;
  /**
   * Supply a verified deployment URL when live. Leave null until verified.
   */
  liveDemoUrl: string | null;
  /**
   * Supply a verified GitHub repository URL when public/ready. Leave null until verified.
   */
  githubUrl: string | null;
  /**
   * Supply an authentic local screenshot path (e.g. "/images/projects/aicte-preview.png") when available.
   */
  previewImage: string | null;
  accentGradient: "blue-violet" | "violet-cyan" | "cyan-blue" | "aurora";
  details: {
    problemStatement: string;
    proposedSolution: string;
    systemArchitecture: string[];
    importantFeatures: string[];
    technicalImplementation: string[];
    screenshots: ProjectScreenshot[];
    futureImprovements: string[];
  };
}

export const PROJECT_FILTERS: Array<{ id: ProjectCategory; label: string }> = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "ai", label: "AI Systems" },
  { id: "platform", label: "Platforms" },
];

/**
 * Centralized, editable project showcase configuration.
 * Add verified repository links, live deployment URLs, and authentic screenshots here.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: "aicte-approval-process-portal",
    index: "01",
    title: "AICTE Approval Process Portal",
    subtitle: "Institutional Approval & Workflow Management Platform",
    category: "platform",
    categoryLabel: "Full Stack · Workflow Platform",
    overview:
      "A full-stack institutional approval and workflow management platform designed to streamline multi-stage regulatory submissions, document reviews, and status tracking.",
    problemSolved:
      "Replaces fragmented manual paperwork and opaque email handoffs with a structured, auditable digital approval workflow across institutional roles.",
    myContribution:
      "Architected the end-to-end application structure, role-aware workflow states, form validation flows, and responsive portal interface.",
    technicalArchitecture:
      "Modular full-stack web architecture separating client workflow views, validated REST API handlers, role-based access boundaries, and relational workflow state persistence.",
    technologyStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST APIs",
    ],
    keyEngineeringChallenge:
      "Designing deterministic state transitions across multi-step institutional reviews while preserving clear audit trails and form validation integrity.",
    liveDemoUrl: null,
    githubUrl: null,
    previewImage: null,
    accentGradient: "blue-violet",
    details: {
      problemStatement:
        "Institutional approval processes involve multiple reviewers, strict compliance checklists, and recurring document submissions. Manual tracking slows down turnaround times and obscures where an application is blocked.",
      proposedSolution:
        "A centralized approval portal that organizes submissions into verifiable stages, enforces required checklist fields before transitions, and surfaces real-time review status to applicants and evaluators.",
      systemArchitecture: [
        "Presentation Layer: Role-tailored dashboards built with React and Tailwind CSS for applicants, reviewers, and administrators.",
        "API & Validation Layer: Node.js + Express REST endpoints enforcing schema validation and stage transition rules.",
        "Persistence Layer: Relational schema tracking institutions, applications, document references, and review audit logs.",
      ],
      importantFeatures: [
        "Structured multi-step application submission flow",
        "Role-based review queues and stage status tracking",
        "Validation guards preventing incomplete submissions",
        "Audit-friendly status history per institutional request",
      ],
      technicalImplementation: [
        "Modeled explicit application lifecycle states (Draft, Submitted, Under Review, Action Required, Approved) to prevent invalid status jumps.",
        "Structured reusable form primitives and consistent API error contracts so validation feedback maps cleanly to UI fields.",
      ],
      screenshots: [],
      futureImprovements: [
        "Automated document completeness pre-checks using AI extraction",
        "Real-time webhook or email notifications for stage transitions",
        "Exportable compliance summary reports for institutional audits",
      ],
    },
  },
  {
    slug: "archguard-ai",
    index: "02",
    title: "ARCHGUARD AI",
    subtitle: "Architecture Drift Detection & Governance Platform",
    category: "ai",
    categoryLabel: "AI Systems · Governance",
    overview:
      "An intelligent software architecture drift detection and governance platform built to help engineering teams identify structural divergence before it compounds into technical debt.",
    problemSolved:
      "Helps engineering teams catch unintended dependency violations, boundary erosion, and architectural drift against intended system rules early in development.",
    myContribution:
      "Designed the governance workflow concept, AI-assisted analysis pipeline design, and interactive architecture insights interface.",
    technicalArchitecture:
      "Layered analysis pipeline combining repository/dependency graph parsing, rule-based structural checks, LLM-assisted reasoning for drift explanations, and a visual governance dashboard.",
    technologyStack: [
      "Python",
      "TypeScript",
      "React",
      "Generative AI",
      "Agentic AI",
      "RAG",
      "LangGraph",
    ],
    keyEngineeringChallenge:
      "Balancing deterministic structural rule verification with contextual LLM reasoning so architectural findings remain actionable and low-noise.",
    liveDemoUrl: null,
    githubUrl: null,
    previewImage: null,
    accentGradient: "violet-cyan",
    details: {
      problemStatement:
        "As codebases scale across teams, implementation shortcuts silently violate intended module boundaries and layering rules. Standard linters check syntax, not architectural intent.",
      proposedSolution:
        "An AI-augmented governance platform that pairs structural dependency inspection with contextual architecture rules to surface drift, explain impact, and guide remediation.",
      systemArchitecture: [
        "Ingestion & Graph Layer: Extracts module relationships and architectural boundary definitions.",
        "Agentic Reasoning Layer: LangGraph-inspired evaluation steps combining deterministic checks with retrieved architectural guidelines (RAG).",
        "Governance UI: Clear severity breakdown, affected modules, and remediation guidance.",
      ],
      importantFeatures: [
        "Architectural boundary & dependency drift inspection",
        "Context-aware explanation of why a structural violation matters",
        "Categorized governance findings for engineering review",
        "Modular rule definitions adaptable per project architecture",
      ],
      technicalImplementation: [
        "Separated deterministic static checks from LLM explanation synthesis so core boundary violations never rely solely on probabilistic outputs.",
        "Designed structured finding schemas so UI cards render clear affected paths, rule references, and remediation hints.",
      ],
      screenshots: [],
      futureImprovements: [
        "Native GitHub Pull Request check integration with inline drift comments",
        "Historical drift trend visualization across release milestones",
        "Interactive 3D module dependency explorer",
      ],
    },
  },
  {
    slug: "bigsale",
    index: "03",
    title: "BIGSALE",
    subtitle: "Electronics & Electrical Products Marketplace",
    category: "fullstack",
    categoryLabel: "Full Stack · E-Commerce",
    overview:
      "A full-stack electronics and electrical products marketplace built for clear product discovery, structured specifications, cart workflows, and scalable catalog management.",
    problemSolved:
      "Organizes dense technical electronics and electrical product catalogs into an intuitive storefront with structured spec filtering and reliable order flows.",
    myContribution:
      "Built the full-stack storefront architecture, catalog browsing & filtering UI, cart/order data flows, and backend API integration.",
    technicalArchitecture:
      "Full-stack commerce architecture featuring responsive product discovery views, RESTful catalog & cart endpoints, and structured database storage for inventory and orders.",
    technologyStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
    keyEngineeringChallenge:
      "Managing structured technical product attributes alongside responsive filtering and consistent cart-to-order state synchronization.",
    liveDemoUrl: null,
    githubUrl: null,
    previewImage: null,
    accentGradient: "cyan-blue",
    details: {
      problemStatement:
        "Electronics and electrical buyers compare technical specifications, ratings, and categories before purchasing. Generic templates make spec-heavy browsing slow and confusing.",
      proposedSolution:
        "A dedicated full-stack marketplace tailored for electronics and electrical goods with clean category navigation, structured product cards, and seamless cart management.",
      systemArchitecture: [
        "Storefront Client: Responsive React UI optimized for quick catalog scanning across mobile and desktop viewports.",
        "Backend Services: Node.js and Express REST APIs handling catalog queries, cart state, and order persistence.",
        "Database Layer: Document-oriented product and order schemas supporting flexible electronics specification attributes.",
      ],
      importantFeatures: [
        "Category-driven electronics & electrical catalog browsing",
        "Detailed product specification presentation",
        "Interactive cart management and quantity updates",
        "Backend-persisted inventory and order workflow",
      ],
      technicalImplementation: [
        "Structured normalized catalog queries and clean client state synchronization to keep cart counts and pricing consistent.",
        "Applied mobile-first responsive card layouts so dense product specifications remain readable on compact screens.",
      ],
      screenshots: [],
      futureImprovements: [
        "AI-assisted product specification comparison and compatibility recommendations",
        "Full-text search indexing with instant spec facets",
        "Order tracking timeline and vendor analytics portal",
      ],
    },
  },
  {
    slug: "findora-ai",
    index: "04",
    title: "FINDORA AI",
    subtitle: "AI-Powered Lost-and-Found Matching & Recovery Platform",
    category: "ai",
    categoryLabel: "AI Systems · Recovery Platform",
    overview:
      "An AI-powered lost-and-found matching and recovery platform engineered to connect lost item reports with found listings using intelligent semantic matching.",
    problemSolved:
      "Eliminates tedious manual scrolling through unorganized lost-and-found posts by automatically surfacing high-likelihood matches between lost and found reports.",
    myContribution:
      "Designed the matching workflow, full-stack reporting interface, semantic comparison logic, and recovery verification flow.",
    technicalArchitecture:
      "Full-stack web platform pairing structured item intake forms with AI semantic similarity matching, database indexing, and guided owner verification.",
    technologyStack: [
      "React",
      "TypeScript",
      "Python",
      "Node.js",
      "Generative AI",
      "LLM Integration",
      "Firebase",
    ],
    keyEngineeringChallenge:
      "Matching inconsistent human descriptions of the same physical item (varying phrasing, missing details, location proximity) while guarding against false-positive claims.",
    liveDemoUrl: null,
    githubUrl: null,
    previewImage: null,
    accentGradient: "aurora",
    details: {
      problemStatement:
        "Campus and public lost-and-found systems rely on keyword search or bulletin boards. Two people describing the same item differently rarely find each other quickly.",
      proposedSolution:
        "An AI-assisted recovery platform that structures lost/found item reports and uses semantic matching to surface relevant candidate pairings for verification.",
      systemArchitecture: [
        "Intake & Discovery UI: Guided lost and found reporting flows with structured attributes (category, location, time, description).",
        "AI Matching Layer: Semantic comparison scoring textual attributes to rank potential matches.",
        "Cloud Persistence: Real-time item registry and status tracking across reported, matched, and recovered states.",
      ],
      importantFeatures: [
        "Structured lost and found item submission flows",
        "AI-assisted semantic matching between lost and found reports",
        "Candidate match review cards for guided recovery",
        "Lifecycle status tracking from report to verified recovery",
      ],
      technicalImplementation: [
        "Combined structured metadata filters (category, date window, location) with AI semantic similarity to narrow candidate matches cleanly.",
        "Designed a clear recovery confirmation step so ownership cues are verified before handoff.",
      ],
      screenshots: [],
      futureImprovements: [
        "Multimodal vision embeddings for direct photo-to-photo item matching",
        "Automated instant alerts when a high-confidence match is posted",
        "Campus/organization multi-tenant moderation dashboard",
      ],
    },
  },
];

