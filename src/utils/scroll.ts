import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

/**
 * Registers the active Lenis smooth-scroll instance for global programmatic navigation.
 */
export function registerLenisInstance(instance: Lenis | null): void {
  lenisInstance = instance;
}

/**
 * Smoothly scrolls to a section ID when present on the current page.
 * Returns true if handled in-page, false if caller should fall back to standard navigation.
 */
export function scrollToSection(sectionId: string, offset = -76): boolean {
  if (typeof window === "undefined") return false;

  const cleanId = sectionId.replace(/^\/?#/, "");
  const target = document.getElementById(cleanId);
  if (!target) return false;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (lenisInstance && !prefersReduced) {
    lenisInstance.scrollTo(target, {
      offset,
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }

  window.history.replaceState(null, "", `#${cleanId}`);
  return true;
}
