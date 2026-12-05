"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { registerLenisInstance } from "@/utils/scroll";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Initializes Lenis smooth scrolling when motion is permitted and cleans up on unmount.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      registerLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    registerLenisInstance(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      registerLenisInstance(null);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

