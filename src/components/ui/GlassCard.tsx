"use client";

import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface GlassCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  spotlight?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  as?: "div" | "article" | "aside";
}

const PADDING_MAP = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-6 sm:p-7",
  lg: "p-7 sm:p-9",
};

/**
 * Glassmorphism container featuring specular edge highlights and optional pointer spotlight.
 */
export function GlassCard({
  children,
  className,
  interactive = true,
  spotlight = true,
  padding = "md",
  as: Component = "div",
}: GlassCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!spotlight) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      onMouseMove={spotlight ? handleMouseMove : undefined}
      className={cn(
        "group relative overflow-hidden rounded-2xl glass-card",
        "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        interactive &&
          "hover:-translate-y-1 hover:border-[#FF1744]/45 hover:shadow-[0_20px_48px_-14px_rgba(8,8,12,0.92),0_0_32px_-12px_rgba(255,23,68,0.35)]",
        PADDING_MAP[padding],
        className
      )}
    >
      {/* Top specular highlight hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#FF647C]/35 to-transparent"
      />

      {/* Pointer-tracked radial spotlight */}
      {spotlight && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(360px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(185, 28, 59, 0.16), rgba(255, 23, 68, 0.06) 42%, transparent 72%)",
          }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </Component>
  );
}

