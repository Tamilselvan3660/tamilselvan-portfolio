"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useMediaQuery } from "./useMediaQuery";

export interface MotionCapabilities {
  reducedMotion: boolean;
  isTouchDevice: boolean;
  isLowPower: boolean;
  enableRichEffects: boolean;
}

/**
 * Evaluates user motion preference, pointer type, and hardware hints so expensive
 * effects (custom cursor, magnetic pull, parallax) are disabled on low-power or touch devices.
 */
export function useMotionCapabilities(): MotionCapabilities {
  const reducedMotion = Boolean(useReducedMotion());
  const isCoarsePointer = useMediaQuery("(pointer: coarse)");
  const noHover = useMediaQuery("(hover: none)");
  const isTouchDevice = isCoarsePointer || noHover;

  const [isLowPower] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const lowCores = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2;
    const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
    const saveData = Boolean(nav.connection?.saveData);
    return lowCores || lowMemory || saveData;
  });

  useEffect(() => {
    // Keep hook reactive only to media queries
  }, []);

  const enableRichEffects = !reducedMotion && !isTouchDevice && !isLowPower;

  return {
    reducedMotion,
    isTouchDevice,
    isLowPower,
    enableRichEffects,
  };
}

