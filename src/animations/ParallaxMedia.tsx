"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";

interface ParallaxMediaProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Applies subtle scroll-linked vertical parallax to imagery on capable desktop viewports.
 */
export function ParallaxMedia({
  children,
  offset = 14,
  className,
}: ParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { enableRichEffects } = useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (!enableRichEffects) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

