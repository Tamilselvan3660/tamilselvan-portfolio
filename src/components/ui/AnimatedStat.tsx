"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import type { AboutStatItem } from "@/config/about";
import { GlassCard } from "./GlassCard";

interface AnimatedStatProps {
  stat: AboutStatItem;
}

export function AnimatedStat({ stat }: AnimatedStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const prefersReduced = useReducedMotion();

  const [animatedValue, setAnimatedValue] = useState<number>(0);

  useEffect(() => {
    if (!isInView || stat.value === null || prefersReduced) return;

    const controls = animate(0, stat.value, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setAnimatedValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, stat.value, prefersReduced]);

  const isVerifiedNumber = stat.value !== null;
  const shownNumber = prefersReduced && stat.value !== null ? stat.value : animatedValue;

  return (
    <div ref={ref}>
      <GlassCard padding="sm" className="h-full border-white/10">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A0A0AA]">
            {stat.label}
          </span>
          <span
            className={
              isVerifiedNumber
                ? "h-2 w-2 rounded-full bg-[#FF1744] shadow-[0_0_8px_#FF1744]"
                : "h-2 w-2 rounded-full bg-[#B91C3B]/80"
            }
          />
        </div>

        <div className="mt-3 flex items-baseline gap-1">
          {isVerifiedNumber ? (
            <>
              <span className="font-display text-3xl font-bold text-white tabular-nums sm:text-4xl">
                {shownNumber}
              </span>
              {stat.suffix && (
                <span className="font-display text-2xl font-bold text-[#FF1744]">
                  {stat.suffix}
                </span>
              )}
            </>
          ) : (
            <span className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {stat.unverifiedLabel}
            </span>
          )}
        </div>

        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#B91C3B] via-[#FF1744] to-[#FF647C] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              width: isInView ? (isVerifiedNumber ? "100%" : "64%") : "0%",
            }}
          />
        </div>

        <p className="mt-2 font-mono text-[10px] tracking-wide text-[#6E6A75]">
          {isVerifiedNumber ? "Verified Metric" : stat.helperText}
        </p>
      </GlassCard>
    </div>
  );
}
