export type SkillCategoryId =
  | "all"
  | "programming"
  | "frontend"
  | "backend"
  | "databases"
  | "ai"
  | "tools-cloud";

export interface SkillCategory {
  id: Exclude<SkillCategoryId, "all">;
  label: string;
  accent: string;
  orbitRadius: number;
  orbitTilt: [number, number, number];
  orbitSpeed: number;
}

export interface SkillItem {
  id: string;
  name: string;
  shortCode: string;
  category: Exclude<SkillCategoryId, "all">;
  description: string;
  focus: string;
  /**
   * Optional verified proficiency label. Leave null/undefined unless verified by the portfolio owner.
   */
  verifiedLevel?: string | null;
  relatedIds: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    accent: "#FF647C",
    orbitRadius: 1.45,
    orbitTilt: [0.22, 0.1, -0.14],
    orbitSpeed: 0.18,
  },
  {
    id: "frontend",
    label: "Frontend",
    accent: "#FF1744",
    orbitRadius: 2.05,
    orbitTilt: [-0.28, 0.15, 0.12],
    orbitSpeed: -0.14,
  },
  {
    id: "backend",
    label: "Backend",
    accent: "#B91C3B",
    orbitRadius: 2.55,
    orbitTilt: [0.18, -0.22, 0.24],
    orbitSpeed: 0.12,
  },
  {
    id: "databases",
    label: "Databases",
    accent: "#FF647C",
    orbitRadius: 3.05,
    orbitTilt: [-0.15, -0.18, -0.22],
    orbitSpeed: -0.1,
  },
  {
    id: "ai",
    label: "AI",
    accent: "#FF1744",
    orbitRadius: 1.75,
    orbitTilt: [0.42, -0.12, 0.18],
    orbitSpeed: 0.16,
  },
  {
    id: "tools-cloud",
    label: "Tools & Cloud",
    accent: "#B91C3B",
    orbitRadius: 3.45,
    orbitTilt: [-0.34, 0.24, -0.1],
    orbitSpeed: 0.09,
  },
];

export const SKILLS_DATA: SkillItem[] = [
  // Programming
  {
    id: "java",
    name: "Java",
    shortCode: "JV",
    category: "programming",
    description:
      "Object-oriented programming, data structures, and structured problem solving for reliable backend logic.",
    focus: "OOP · Data Structures & Algorithms",
    verifiedLevel: null,
    relatedIds: ["python", "nodejs", "mysql"],
  },
  {
    id: "python",
    name: "Python",
    shortCode: "PY",
    category: "programming",
    description:
      "Primary language for AI engineering, LLM orchestration, scripting, and rapid backend prototyping.",
    focus: "AI Workflows · Automation · APIs",
    verifiedLevel: null,
    relatedIds: ["generative-ai", "rag", "langgraph"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    shortCode: "JS",
    category: "programming",
    description:
      "Core web runtime language driving interactive DOM experiences, async APIs, and full-stack logic.",
    focus: "ESNext · Async Runtime · Browser APIs",
    verifiedLevel: null,
    relatedIds: ["typescript", "react", "nodejs"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    shortCode: "TS",
    category: "programming",
    description:
      "Statically typed JavaScript enabling safer refactoring, strict API contracts, and scalable architectures.",
    focus: "Type Safety · Scalable Codebases",
    verifiedLevel: null,
    relatedIds: ["react", "nodejs", "javascript"],
  },

  // Frontend
  {
    id: "react",
    name: "React",
    shortCode: "RE",
    category: "frontend",
    description:
      "Component-driven UI engineering with hooks, composable state patterns, and 3D React Three Fiber rendering.",
    focus: "Component Architecture · Interactive UI",
    verifiedLevel: null,
    relatedIds: ["typescript", "tailwind", "javascript"],
  },
  {
    id: "html",
    name: "HTML",
    shortCode: "H5",
    category: "frontend",
    description:
      "Semantic document structure, accessible landmarks, and SEO-friendly markup foundations.",
    focus: "Semantic Markup · Accessibility",
    verifiedLevel: null,
    relatedIds: ["css", "react", "tailwind"],
  },
  {
    id: "css",
    name: "CSS",
    shortCode: "CS",
    category: "frontend",
    description:
      "Modern Grid, Flexbox, custom properties, backdrop filters, and GPU-composited transitions.",
    focus: "Responsive Layouts · Visual Systems",
    verifiedLevel: null,
    relatedIds: ["html", "tailwind", "react"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    shortCode: "TW",
    category: "frontend",
    description:
      "Utility-first styling architecture paired with design tokens for rapid, consistent UI delivery.",
    focus: "Design Systems · Responsive Utility Styling",
    verifiedLevel: null,
    relatedIds: ["css", "react", "typescript"],
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    shortCode: "ND",
    category: "backend",
    description:
      "Event-driven JavaScript runtime for scalable API servers, streaming endpoints, and tooling.",
    focus: "Server Runtime · Async I/O",
    verifiedLevel: null,
    relatedIds: ["express", "rest-apis", "typescript"],
  },
  {
    id: "express",
    name: "Express.js",
    shortCode: "EX",
    category: "backend",
    description:
      "Minimalist Node.js web framework for structured routing, middleware pipelines, and REST services.",
    focus: "Middleware · Routing · API Services",
    verifiedLevel: null,
    relatedIds: ["nodejs", "rest-apis", "mongodb"],
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    shortCode: "API",
    category: "backend",
    description:
      "Clean resource-oriented HTTP endpoints with schema validation, error handling, and predictable contracts.",
    focus: "HTTP Contracts · Validation · Integration",
    verifiedLevel: null,
    relatedIds: ["nodejs", "express", "postgresql"],
  },

  // Databases
  {
    id: "mysql",
    name: "MySQL",
    shortCode: "MY",
    category: "databases",
    description:
      "Relational database modeling with normalized schemas, joins, indexing, and transactional queries.",
    focus: "Relational Modeling · SQL Queries",
    verifiedLevel: null,
    relatedIds: ["postgresql", "java", "rest-apis"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    shortCode: "PG",
    category: "databases",
    description:
      "Advanced relational data store supporting structured schemas, JSONB, and vector-ready extensions.",
    focus: "Relational Integrity · Scalable Storage",
    verifiedLevel: null,
    relatedIds: ["mysql", "rest-apis", "rag"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    shortCode: "MG",
    category: "databases",
    description:
      "Flexible document database ideal for iterative schemas, nested payloads, and Node.js backends.",
    focus: "Document Store · Flexible Schemas",
    verifiedLevel: null,
    relatedIds: ["express", "nodejs", "firebase"],
  },
  {
    id: "firebase",
    name: "Firebase",
    shortCode: "FB",
    category: "databases",
    description:
      "Real-time cloud backend platform for authentication, synced NoSQL collections, and fast hosting.",
    focus: "Realtime Sync · Auth · Cloud Storage",
    verifiedLevel: null,
    relatedIds: ["mongodb", "react", "google-cloud"],
  },

  // AI
  {
    id: "generative-ai",
    name: "Generative AI",
    shortCode: "GEN",
    category: "ai",
    description:
      "Designing prompt pipelines, structured model outputs, and multimodal generative user experiences.",
    focus: "Foundation Models · Structured Outputs",
    verifiedLevel: null,
    relatedIds: ["python", "llm-integration", "agentic-ai"],
  },
  {
    id: "agentic-ai",
    name: "Agentic AI",
    shortCode: "AGT",
    category: "ai",
    description:
      "Autonomous tool-calling workflows capable of multi-step reasoning, planning, and task execution.",
    focus: "Tool Use · Reasoning Loops",
    verifiedLevel: null,
    relatedIds: ["langgraph", "generative-ai", "rag"],
  },
  {
    id: "llm-integration",
    name: "LLM Integration",
    shortCode: "LLM",
    category: "ai",
    description:
      "Connecting production web apps to language models with streaming responses, guards, and latency control.",
    focus: "Streaming UX · API Orchestration",
    verifiedLevel: null,
    relatedIds: ["generative-ai", "rest-apis", "python"],
  },
  {
    id: "rag",
    name: "RAG",
    shortCode: "RAG",
    category: "ai",
    description:
      "Retrieval-Augmented Generation pipelines grounding LLM answers in indexed domain knowledge.",
    focus: "Embeddings · Context Retrieval",
    verifiedLevel: null,
    relatedIds: ["python", "postgresql", "agentic-ai"],
  },
  {
    id: "langgraph",
    name: "LangGraph",
    shortCode: "LG",
    category: "ai",
    description:
      "Stateful graph-based orchestration for controllable multi-agent and human-in-the-loop AI flows.",
    focus: "Stateful Graphs · Multi-Agent Control",
    verifiedLevel: null,
    relatedIds: ["agentic-ai", "python", "llm-integration"],
  },

  // Tools & Cloud
  {
    id: "git",
    name: "Git",
    shortCode: "GIT",
    category: "tools-cloud",
    description:
      "Distributed version control for clean branching, atomic commits, and collaborative code workflows.",
    focus: "Version Control · Branching",
    verifiedLevel: null,
    relatedIds: ["github", "vscode", "docker"],
  },
  {
    id: "github",
    name: "GitHub",
    shortCode: "GH",
    category: "tools-cloud",
    description:
      "Code hosting, pull request reviews, issue tracking, and automated CI/CD workflow pipelines.",
    focus: "Collaboration · CI/CD",
    verifiedLevel: null,
    relatedIds: ["git", "docker", "google-cloud"],
  },
  {
    id: "docker",
    name: "Docker",
    shortCode: "DK",
    category: "tools-cloud",
    description:
      "Containerized environments ensuring consistent builds across local development and cloud deployment.",
    focus: "Containers · Reproducible Builds",
    verifiedLevel: null,
    relatedIds: ["google-cloud", "nodejs", "github"],
  },
  {
    id: "google-cloud",
    name: "Google Cloud",
    shortCode: "GCP",
    category: "tools-cloud",
    description:
      "Cloud infrastructure for deploying scalable services, managed databases, and AI-enabled workloads.",
    focus: "Cloud Deployment · Managed Services",
    verifiedLevel: null,
    relatedIds: ["docker", "firebase", "github"],
  },
  {
    id: "vscode",
    name: "VS Code",
    shortCode: "VS",
    category: "tools-cloud",
    description:
      "Primary engineering IDE configured with TypeScript diagnostics, debugging, and linting extensions.",
    focus: "Developer Tooling · Debugging",
    verifiedLevel: null,
    relatedIds: ["git", "typescript", "python"],
  },
];

export function getCategoryMeta(categoryId: Exclude<SkillCategoryId, "all">): SkillCategory {
  return (
    SKILL_CATEGORIES.find((cat) => cat.id === categoryId) ?? SKILL_CATEGORIES[0]
  );
}

