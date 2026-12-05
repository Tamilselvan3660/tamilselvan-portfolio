export interface VerifiedSocialLink {
  id: "github" | "linkedin";
  label: string;
  /**
   * Set to your verified profile URL (e.g. "https://github.com/username").
   * Leave null until verified so unverified links are never published.
   */
  href: string | null;
}

export const SITE_CONFIG = {
  brandName: "TAMILSELVAN",
  ownerName: "Tamilselvan",
  roleTitle: "Full Stack Developer | AI Engineer | Creative Technologist",
  tagline:
    "Building intelligent digital experiences that turn ambitious ideas into reality.",
  location: "VSB Engineering College · India",
  availability: "Available for Full Stack & AI Engineering Roles",
  /**
   * Set to your verified professional email address when ready.
   */
  email: null as string | null,
  /**
   * Actual resume file served via /api/resume (streams public/resume/Tamilselvan-Resume.pdf).
   * Set to null if you want to temporarily hide the download action.
   */
  resumePath: "/api/resume" as string | null,
  resumeFileName: "Tamilselvan-Resume.pdf",
  socials: [
    { id: "github", label: "GitHub", href: null },
    { id: "linkedin", label: "LinkedIn", href: null },
  ] as VerifiedSocialLink[],
} as const;
