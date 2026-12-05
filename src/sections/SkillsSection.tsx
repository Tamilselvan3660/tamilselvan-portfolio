"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Box, LayoutGrid } from "lucide-react";
import {
  SKILL_CATEGORIES,
  SKILLS_DATA,
  type SkillCategoryId,
  type SkillItem,
} from "@/config/skills";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import { Reveal } from "@/animations/MotionPrimitives";
import { GradientText } from "@/components/ui/GradientText";
import { SkillInfoCard } from "@/components/skills/SkillInfoCard";
import { Skills2DList } from "@/components/skills/Skills2DList";
import { Section } from "@/layouts/Section";
import { cn } from "@/utils/cn";

const SkillsGalaxyCanvas = dynamic(
  () => import("@/three/SkillsGalaxyCanvas").then((mod) => mod.SkillsGalaxyCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[500px] items-center justify-center rounded-2xl border border-[#B91C3B]/25 bg-[#08080C]/85 font-mono text-xs tracking-wider text-[#A0A0AA] lg:h-[560px]">
        INITIALIZING 3D SKILLS GALAXY...
      </div>
    ),
  }
);

/**
 * Interactive 3D Skills Galaxy section with category filters, click detail card,
 * and automatic accessible 2D matrix for mobile and reduced-motion users.
 */
export function SkillsSection() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const { reducedMotion: prefersReduced, isLowPower } = useMotionCapabilities();

  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>("all");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");

  const force2D = isMobile || prefersReduced || isLowPower || viewMode === "2d";

  const accessibleList = (
    <Skills2DList
      activeCategory={activeCategory}
      selectedSkillId={selectedSkill?.id ?? null}
      onSelectSkill={setSelectedSkill}
    />
  );

  return (
    <Section
      id="skills"
      surface="primary"
      eyebrow="03 / SKILLS GALAXY"
      title={
        <>
          Interactive{" "}
          <GradientText variant="cyan-blue">Technology Universe</GradientText>
        </>
      }
      description="Explore my engineering stack across Full-Stack, Databases, AI & Agentic workflows, and Cloud tooling. Filter by domain or select any node for details."
    >
      {/* Filter Bar + Accessible Mode Switch */}
      <Reveal>
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-full border px-3.5 py-1.5 font-mono text-xs tracking-wider transition-all cursor-pointer",
                activeCategory === "all"
                  ? "border-[#FF1744]/60 bg-[#B91C3B]/25 text-white shadow-[0_0_20px_-6px_rgba(255,23,68,0.65)]"
                  : "border-white/12 bg-[#171018]/65 text-[#A0A0AA] hover:border-[#B91C3B]/45 hover:text-white"
              )}
            >
              All ({SKILLS_DATA.length})
            </button>

            {SKILL_CATEGORIES.map((category) => {
              const count = SKILLS_DATA.filter((s) => s.category === category.id).length;
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs tracking-wider transition-all cursor-pointer",
                    isActive
                      ? "border-[#FF1744]/60 bg-[#FF1744]/15 text-white shadow-[0_0_20px_-6px_rgba(255,23,68,0.55)]"
                      : "border-white/12 bg-[#171018]/65 text-[#A0A0AA] hover:border-[#B91C3B]/45 hover:text-white"
                  )}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: category.accent }}
                  />
                  {category.label} ({count})
                </button>
              );
            })}
          </div>

          {/* Desktop 3D / 2D Toggle */}
          {!isMobile && !prefersReduced && (
            <div className="inline-flex self-start rounded-full border border-[#B91C3B]/25 bg-[#110D12]/80 p-1">
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all cursor-pointer",
                  viewMode === "3d"
                    ? "bg-[#B91C3B]/30 text-white"
                    : "text-[#A0A0AA] hover:text-white"
                )}
              >
                <Box className="h-3.5 w-3.5 text-[#FF1744]" />
                3D Galaxy
              </button>
              <button
                type="button"
                onClick={() => setViewMode("2d")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all cursor-pointer",
                  viewMode === "2d"
                    ? "bg-[#B91C3B]/30 text-white"
                    : "text-[#A0A0AA] hover:text-white"
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5 text-[#FF647C]" />
                2D Index
              </button>
            </div>
          )}
        </div>
      </Reveal>

      {/* Main 3D Galaxy or Accessible 2D List */}
      {force2D ? (
        accessibleList
      ) : (
        <SkillsGalaxyCanvas
          activeCategory={activeCategory}
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
          fallback={accessibleList}
        />
      )}

      {/* Selected Technology Information Card (Opened on Click) */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {selectedSkill && (
            <SkillInfoCard
              key={selectedSkill.id}
              skill={selectedSkill}
              onClose={() => setSelectedSkill(null)}
              onSelectSkill={setSelectedSkill}
              onFilterCategory={(cat) => setActiveCategory(cat)}
            />
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}

