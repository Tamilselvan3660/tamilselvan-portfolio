import { cn } from "@/utils/cn";

type GlowTone = "violet" | "blue" | "cyan" | "dual";
type GlowSize = "sm" | "md" | "lg";

interface GlowEffectProps {
  tone?: GlowTone;
  size?: GlowSize;
  className?: string;
}

const TONE_CLASSES: Record<GlowTone, string> = {
  violet: "bg-[#B91C3B]/18",
  blue: "bg-[#FF1744]/12",
  cyan: "bg-[#FF647C]/12",
  dual: "bg-gradient-to-tr from-[#B91C3B]/18 via-[#FF1744]/12 to-[#FF647C]/10",
};

const SIZE_CLASSES: Record<GlowSize, string> = {
  sm: "h-48 w-48 blur-[72px]",
  md: "h-72 w-72 sm:h-96 sm:w-96 blur-[110px]",
  lg: "h-[26rem] w-[26rem] sm:h-[38rem] sm:w-[38rem] blur-[140px]",
};

/**
 * Ambient radial glow layer for atmospheric Midnight Blue + Violet depth.
 */
export function GlowEffect({ tone = "violet", size = "md", className }: GlowEffectProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none rounded-full",
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
        className
      )}
    />
  );
}

