import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface BadgeProps {
  children: ReactNode;
  tone?: "violet" | "blue" | "cyan" | "neutral";
  pulse?: boolean;
  className?: string;
}

const TONE_MAP = {
  violet: "border-[#B91C3B]/45 bg-[#B91C3B]/16 text-[#FFD0D8]",
  blue: "border-[#FF647C]/35 bg-[#FF647C]/12 text-[#FFD6DD]",
  cyan: "border-[#FF1744]/40 bg-[#FF1744]/12 text-[#FF647C]",
  neutral: "border-white/14 bg-[#171018]/75 text-[#A0A0AA]",
};

const DOT_MAP = {
  violet: "bg-[#B91C3B]",
  blue: "bg-[#FF647C]",
  cyan: "bg-[#FF1744]",
  neutral: "bg-[#A0A0AA]",
};

/**
 * Pill badge for status indicators, section eyebrows, and tech tags.
 */
export function Badge({ children, tone = "violet", pulse = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium tracking-wider backdrop-blur-md",
        TONE_MAP[tone],
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
              DOT_MAP[tone]
            )}
          />
          <span className={cn("relative inline-flex h-2 w-2 rounded-full", DOT_MAP[tone])} />
        </span>
      )}
      {children}
    </span>
  );
}

