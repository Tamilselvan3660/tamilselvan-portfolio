export interface AboutStatItem {
  id: "projects" | "technologies" | "certifications" | "achievements";
  label: string;
  /**
   * Set to a verified integer when ready (e.g. 6). Keep null until verified so no fake numbers are shown.
   */
  value: number | null;
  suffix?: string;
  /**
   * Displayed only when `value` is null (unverified).
   */
  unverifiedLabel: string;
  helperText: string;
}

export interface FocusAreaItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  context: string;
  description: string;
  highlights: string[];
}

export interface AboutContentConfig {
  eyebrow: string;
  headingPrefix: string;
  headingAccent: string;
  introduction: string;
  bioParagraphs: string[];
  profile: {
    imageSrc: string;
    imageAlt: string;
    name: string;
    headline: string;
    location: string;
    statusLabel: string;
  };
  education: {
    institution: string;
    degree: string;
    period: string;
    focus: string;
  };
  focusAreas: FocusAreaItem[];
  stats: AboutStatItem[];
  journey: {
    eyebrow: string;
    title: string;
    subtitle: string;
    milestones: JourneyMilestone[];
  };
}

/**
 * Editable About section content. Update stats, profile image, focus areas, and journey
 * milestones here without touching UI components.
 */
export const ABOUT_DATA: AboutContentConfig = {
  eyebrow: "02 / ABOUT ME",
  headingPrefix: "Engineering with ",
  headingAccent: "Purpose & Precision",
  introduction:
    "I'm a software developer passionate about building scalable applications, intelligent systems and meaningful digital experiences.",
  bioParagraphs: [
    "Currently pursuing my B.E. in Computer Science and Engineering at VSB Engineering College (2024–2028), I approach software as an intersection of disciplined engineering and creative problem solving.",
    "My core interests span full-stack application development, AI and Agentic AI workflows, and clean software architecture—designing modular systems that remain maintainable as complexity grows.",
  ],
  profile: {
    imageSrc: "/images/tamilselvan-profile.jpg",
    imageAlt: "Tamilselvan — Software Developer and AI Engineer photograph",
    name: "Tamilselvan",
    headline: "B.E. Computer Science & Engineering",
    location: "VSB Engineering College",
    statusLabel: "2024–2028 Cohort",
  },
  education: {
    institution: "VSB Engineering College",
    degree: "B.E. Computer Science and Engineering",
    period: "2024–2028",
    focus: "Algorithms, Full-Stack Systems, Applied AI & Software Architecture",
  },
  focusAreas: [
    {
      id: "fullstack",
      title: "Full-Stack Development",
      tag: "END-TO-END",
      summary:
        "Designing responsive React & Next.js interfaces backed by type-safe APIs, structured databases, and predictable state flows.",
    },
    {
      id: "agentic-ai",
      title: "AI & Agentic AI Systems",
      tag: "INTELLIGENCE",
      summary:
        "Exploring LLM orchestration, tool-using autonomous agents, retrieval pipelines, and human-centered AI interfaces.",
    },
    {
      id: "architecture",
      title: "Software Architecture",
      tag: "SCALABILITY",
      summary:
        "Applying separation of concerns, clean abstractions, and performance budgets so applications stay resilient under growth.",
    },
    {
      id: "problem-solving",
      title: "Problem-Solving Mindset",
      tag: "FIRST PRINCIPLES",
      summary:
        "Breaking ambiguous technical challenges into testable hypotheses, measuring bottlenecks, and iterating with clarity.",
    },
    {
      id: "aspirations",
      title: "Career Aspirations",
      tag: "ROADMAP",
      summary:
        "Aiming to build high-impact full-stack and AI-native products alongside engineering teams solving real-world problems at scale.",
    },
  ],
  stats: [
    {
      id: "projects",
      label: "Projects",
      value: null,
      suffix: "+",
      unverifiedLabel: "Curating",
      helperText: "Editable in src/config/about.ts",
    },
    {
      id: "technologies",
      label: "Technologies",
      value: null,
      suffix: "+",
      unverifiedLabel: "Expanding",
      helperText: "Editable in src/config/about.ts",
    },
    {
      id: "certifications",
      label: "Certifications",
      value: null,
      unverifiedLabel: "In Progress",
      helperText: "Editable in src/config/about.ts",
    },
    {
      id: "achievements",
      label: "Achievements",
      value: null,
      suffix: "+",
      unverifiedLabel: "Building",
      helperText: "Editable in src/config/about.ts",
    },
  ],
  journey: {
    eyebrow: "MY JOURNEY",
    title: "Continuous Growth from Foundations to Intelligent Systems",
    subtitle:
      "A transparent progression across computer science fundamentals, full-stack craftsmanship, and applied AI.",
    milestones: [
      {
        id: "cs-foundation",
        period: "2024",
        title: "Started B.E. Computer Science & Engineering",
        context: "VSB Engineering College · 2024–2028",
        description:
          "Built a strong grounding in data structures, core programming paradigms, problem solving, and clean code habits.",
        highlights: ["Computer Science Core", "Structured Problem Solving", "Algorithms"],
      },
      {
        id: "fullstack-craft",
        period: "2024 — 2025",
        title: "Full-Stack Web & Architecture Exploration",
        context: "Modern Web & Interactive UI",
        description:
          "Expanded into component-driven frontend architecture, TypeScript, backend APIs, and immersive 3D web experiences.",
        highlights: ["React & Next.js", "TypeScript", "System Design"],
      },
      {
        id: "ai-agentic",
        period: "2025 — PRESENT",
        title: "AI, Agentic Workflows & Creative Technology",
        context: "Intelligent Digital Products",
        description:
          "Focusing on combining scalable full-stack engineering with AI and Agentic AI systems to turn ambitious ideas into production-ready tools.",
        highlights: ["Agentic AI", "Full-Stack Engineering", "3D WebGL"],
      },
    ],
  },
};
