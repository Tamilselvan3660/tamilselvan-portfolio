export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
  index: string;
}

export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "contact";

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "HOME", href: "/#home", index: "01" },
  { id: "about", label: "ABOUT", href: "/#about", index: "02" },
  { id: "skills", label: "SKILLS", href: "/#skills", index: "03" },
  { id: "projects", label: "PROJECTS", href: "/#projects", index: "04" },
  { id: "experience", label: "EXPERIENCE", href: "/#experience", index: "05" },
  { id: "contact", label: "CONTACT", href: "/#contact", index: "06" },
];

export const SECTION_IDS: SectionId[] = NAV_ITEMS.map((item) => item.id);

