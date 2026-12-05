"use client";

import { useEffect, useState } from "react";
import { SECTION_IDS, type SectionId } from "@/config/navigation";

/**
 * Tracks the currently active section based on viewport intersection and scroll position.
 */
export function useActiveSection(defaultSection: SectionId = "home"): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(defaultSection);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const visibilityMap = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          visibilityMap.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        // Near bottom of page -> force contact/last section active
        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
        if (nearBottom) {
          setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
          return;
        }

        // Near very top -> force home active
        if (window.scrollY < 80) {
          setActiveSection(SECTION_IDS[0]);
          return;
        }

        let bestId: SectionId | null = null;
        let bestRatio = 0;

        for (const id of SECTION_IDS) {
          const ratio = visibilityMap.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-22% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    const handleEdgeScroll = () => {
      if (window.scrollY < 80) {
        setActiveSection(SECTION_IDS[0]);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
      }
    };

    window.addEventListener("scroll", handleEdgeScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleEdgeScroll);
    };
  }, []);

  return activeSection;
}

