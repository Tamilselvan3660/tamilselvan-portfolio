export type ExperienceCategory =
  | "all"
  | "education"
  | "internships"
  | "certifications"
  | "coding"
  | "development"
  | "workshops";

export interface TimelineRecord {
  id: string;
  category: Exclude<ExperienceCategory, "all">;
  categoryLabel: string;
  dateLabel: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
  /**
   * True when backed by verified user records; false for editable slots awaiting user records.
   */
  verified: boolean;
}

export const EXPERIENCE_FILTERS: Array<{ id: ExperienceCategory; label: string }> = [
  { id: "all", label: "All Records" },
  { id: "education", label: "Education" },
  { id: "internships", label: "Internships" },
  { id: "certifications", label: "Certifications" },
  { id: "coding", label: "Coding Achievements" },
  { id: "development", label: "Development" },
  { id: "workshops", label: "Workshops & Events" },
];

/**
 * Editable Experience & Achievements timeline data.
 * Only verified details are populated; add real internship, certification, and workshop
 * records here as they become available.
 */
export const EXPERIENCE_DATA: TimelineRecord[] = [
  {
    id: "edu-vsb",
    category: "education",
    categoryLabel: "Education",
    dateLabel: "2024 — 2028",
    title: "B.E. Computer Science and Engineering",
    organization: "VSB Engineering College",
    description:
      "Pursuing undergraduate engineering studies with strong focus on computer science fundamentals, full-stack software engineering, and applied AI systems.",
    highlights: [
      "Computer Science Fundamentals",
      "Full-Stack Engineering",
      "AI & Agentic Workflows",
    ],
    verified: true,
  },
  {
    id: "coding-club-prize",
    category: "coding",
    categoryLabel: "Coding Achievement",
    dateLabel: "Verified Achievement",
    title: "Second Prize — Coding Club Competition",
    organization: "Coding Club",
    description:
      "Awarded Second Prize in the Coding Club technical competition, demonstrating algorithmic problem solving, speed, and structured code execution under time constraints.",
    highlights: ["Second Prize", "Problem Solving", "Competitive Coding"],
    verified: true,
  },
  {
    id: "dev-platforms",
    category: "development",
    categoryLabel: "Development Accomplishment",
    dateLabel: "Ongoing Portfolio Engineering",
    title: "Full-Stack & AI Platform Engineering",
    organization: "Independent & Academic Builds",
    description:
      "Designed and engineered end-to-end software architectures spanning institutional workflows (AICTE Approval Process Portal), AI governance (ARCHGUARD AI), e-commerce (BIGSALE), and AI recovery matching (FINDORA AI).",
    highlights: [
      "AICTE Approval Process Portal",
      "ARCHGUARD AI",
      "BIGSALE",
      "FINDORA AI",
    ],
    verified: true,
  },
  {
    id: "internship-slot",
    category: "internships",
    categoryLabel: "Internship Experience",
    dateLabel: "Add Verified Dates",
    title: "Internship Experience Slot",
    organization: "Organization Pending Verification",
    description:
      "No verified internship records have been added yet. Add company name, role, verified dates, and key deliverables in src/config/experience.ts.",
    highlights: ["Editable Slot", "src/config/experience.ts"],
    verified: false,
  },
  {
    id: "certification-slot",
    category: "certifications",
    categoryLabel: "Technical Certifications",
    dateLabel: "Add Verified Issue Dates",
    title: "Technical Certifications Slot",
    organization: "Issuing Body Pending Verification",
    description:
      "No verified certification names have been added yet. Add official credential titles, issuing organizations, and verification IDs in src/config/experience.ts.",
    highlights: ["Editable Slot", "src/config/experience.ts"],
    verified: false,
  },
  {
    id: "workshops-slot",
    category: "workshops",
    categoryLabel: "Workshops & Technical Events",
    dateLabel: "Add Verified Event Dates",
    title: "Workshops & Technical Events Slot",
    organization: "Host / Event Pending Verification",
    description:
      "No verified workshop or technical event records have been added yet. Add event titles, host organizations, and takeaways in src/config/experience.ts.",
    highlights: ["Editable Slot", "src/config/experience.ts"],
    verified: false,
  },
];

