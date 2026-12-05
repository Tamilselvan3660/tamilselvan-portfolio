"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/animations/variants";
import { SITE_CONFIG } from "@/config/site";

const SESSION_BOOT_KEY = "tamilselvan-portfolio-booted";

/**
 * Brief, non-blocking loading curtain displayed once per browser session.
 * Skipped automatically when prefers-reduced-motion is active.
 */
export function InitialLoader() {
  const prefersReduced = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    const alreadyBooted = window.sessionStorage.getItem(SESSION_BOOT_KEY) === "1";
    const delayMs = prefersReduced || alreadyBooted ? 0 : 280;

    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem(SESSION_BOOT_KEY, "1");
      setShow(false);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08080C]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF647C]/40 bg-gradient-to-br from-[#B91C3B] to-[#FF1744] font-mono text-sm font-bold text-white shadow-[0_0_32px_rgba(255,23,68,0.6)]">
              &lt;/&gt;
            </span>
            <p className="font-display text-lg font-bold tracking-[0.2em] text-white">
              {SITE_CONFIG.brandName}
            </p>
            <div className="h-1 w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
                className="h-full origin-left bg-gradient-to-r from-[#B91C3B] via-[#FF1744] to-[#FF647C]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
