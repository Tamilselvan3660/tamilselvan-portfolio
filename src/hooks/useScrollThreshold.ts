"use client";

import { useEffect, useState } from "react";

/**
 * Returns true when the page has been scrolled past the specified vertical threshold.
 */
export function useScrollThreshold(threshold = 24): boolean {
  const [isPastThreshold, setIsPastThreshold] = useState(false);

  useEffect(() => {
    const update = () => {
      setIsPastThreshold(window.scrollY > threshold);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return isPastThreshold;
}

