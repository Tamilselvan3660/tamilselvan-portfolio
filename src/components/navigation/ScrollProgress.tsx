"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import type { SectionId } from "@/config/navigation";
import { NAV_ITEMS } from "@/config/navigation";
import { scrollToSection } from "@/utils/scroll";
import { cn } from "@/utils/cn";

interface ScrollProgressProps {
  activeSection: SectionId;
}

/**
 * Renders a GPU-accelerated top scroll progress bar, desktop section HUD,
 * and a responsive back-to-top control across all viewports.
 */
export function ScrollProgress({ activeSection }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(100, Math.round(latest * 100)));
    setPercent(clamped);
    setShowBackTop(latest > 0.06);
  });

  const currentNav = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  const handleBackToTop = () => {
    if (!scrollToSection("home")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top gradient scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-white/[0.04]"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#B91C3B] via-[#FF1744] to-[#FF647C] shadow-[0_0_12px_rgba(255,23,68,0.75)]"
          style={{ scaleX }}
        />
      </div>

      {/* Responsive Back-to-Top & Telemetry Pill */}
      <div
        className={cn(
          "fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-[#B91C3B]/35 bg-[#110D12]/88 p-1.5 backdrop-blur-xl shadow-[0_12px_32px_-8px_rgba(8,8,12,0.88)] transition-all duration-300 lg:bottom-6 lg:right-6 lg:px-3.5 lg:py-2",
          showBackTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        )}
      >
        <span className="hidden font-mono text-[11px] tracking-wider text-[#A0A0AA] tabular-nums lg:inline">
          <span className="text-[#FF647C]">{currentNav.index}</span> / {currentNav.label}
        </span>
        <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 lg:inline" />
        <span className="hidden w-9 text-right font-mono text-[11px] font-medium text-white tabular-nums lg:inline">
          {percent}%
        </span>
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Scroll back to top"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#B91C3B]/35 text-[#FFD0D8] transition-all hover:scale-105 hover:bg-[#FF1744]/55 hover:text-white cursor-pointer lg:h-6 lg:w-6"
        >
          <ArrowUp className="h-4 w-4 lg:h-3.5 lg:w-3.5" />
        </button>
      </div>
    </>
  );
}
