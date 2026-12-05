import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type GradientVariant = "aurora" | "violet" | "cyan-blue";

interface GradientTextProps {
  children: ReactNode;
  variant?: GradientVariant;
  as?: "span" | "h1" | "h2" | "h3" | "p";
  className?: string;
}

const GRADIENT_CLASSES: Record<GradientVariant, string> = {
  aurora: "bg-gradient-to-r from-[#FF647C] via-[#FF1744] to-[#B91C3B]",
  violet: "bg-gradient-to-r from-white via-[#FF647C] to-[#B91C3B]",
  "cyan-blue": "bg-gradient-to-r from-[#FF647C] to-[#FF1744]",
};

/**
 * Renders crisp crimson gradient-clipped display or accent typography.
 */
export function GradientText({
  children,
  variant = "aurora",
  as: Component = "span",
  className,
}: GradientTextProps) {
  return (
    <Component
      className={cn(
        "inline-block bg-clip-text text-transparent",
        GRADIENT_CLASSES[variant],
        className
      )}
    >
      {children}
    </Component>
  );
}
