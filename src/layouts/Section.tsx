import type { ReactNode } from "react";
import type { SectionId } from "@/config/navigation";
import { cn } from "@/utils/cn";
import { Container } from "./Container";

interface SectionProps {
  id: SectionId;
  children: ReactNode;
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  surface?: "primary" | "secondary";
  className?: string;
  containerSize?: "narrow" | "default" | "wide";
  noPadding?: boolean;
}

/**
 * Consistent section wrapper with anchor ID, alternating background surfaces, and typography header.
 */
export function Section({
  id,
  children,
  eyebrow,
  title,
  description,
  surface = "primary",
  className,
  containerSize = "default",
  noPadding = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 overflow-hidden",
        surface === "secondary" ? "bg-[#110D12]/65" : "bg-transparent",
        !noPadding && "py-20 sm:py-24 lg:py-32",
        className
      )}
    >
      <Container size={containerSize}>
        {(eyebrow || title || description) && (
          <header className="mb-12 max-w-2xl sm:mb-16">
            {eyebrow && (
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#FF647C]">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-relaxed text-[#A0A0AA] sm:text-lg">
                {description}
              </p>
            )}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}

