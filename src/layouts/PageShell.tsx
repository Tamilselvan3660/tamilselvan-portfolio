"use client";

import type { ReactNode } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { PageTransition } from "@/animations/PageTransition";
import { InitialLoader } from "@/components/feedback/InitialLoader";
import { Navbar } from "@/components/navigation/Navbar";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { GlowEffect } from "@/components/ui/GlowEffect";
import { Footer } from "./Footer";

interface PageShellProps {
  children: ReactNode;
}

/**
 * Top-level page shell providing ambient atmosphere, initial loader, desktop cursor,
 * sticky navigation, page transitions, and scroll progress.
 */
export function PageShell({ children }: PageShellProps) {
  const activeSection = useActiveSection("home");

  return (
    <div className="theme-shell relative min-h-dvh bg-[#08080C] text-white transition-colors duration-300">
      <InitialLoader />
      <CustomCursor />

      {/* Fixed atmospheric backdrop (restrained crimson ambient lighting) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-cyber-grid absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]" />
        <GlowEffect
          tone="violet"
          size="lg"
          className="absolute -left-44 -top-44 opacity-35"
        />
        <GlowEffect
          tone="blue"
          size="lg"
          className="absolute -right-44 top-1/4 opacity-25"
        />
        <GlowEffect
          tone="cyan"
          size="md"
          className="absolute bottom-0 left-1/3 opacity-20"
        />
      </div>

      <ScrollProgress activeSection={activeSection} />
      <Navbar activeSection={activeSection} />

      <main className="relative z-10">
        <PageTransition>{children}</PageTransition>
      </main>

      <Footer />
    </div>
  );
}
