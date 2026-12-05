"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  Calendar,
  Code2,
  GraduationCap,
  Layers,
  Presentation,
} from "lucide-react";
import {
  EXPERIENCE_DATA,
  EXPERIENCE_FILTERS,
  type ExperienceCategory,
  type TimelineRecord,
} from "@/config/experience";
import { EASE_OUT_EXPO } from "@/animations/variants";
import { Reveal } from "@/animations/MotionPrimitives";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowEffect } from "@/components/ui/GlowEffect";
import { GradientText } from "@/components/ui/GradientText";
import { Section } from "@/layouts/Section";
import { cn } from "@/utils/cn";

const CATEGORY_ICONS: Record<TimelineRecord["category"], typeof GraduationCap> = {
  education: GraduationCap,
  internships: Briefcase,
  certifications: BadgeCheck,
  coding: Award,
  development: Code2,
  workshops: Presentation,
};

export function ExperienceSection() {
  const [activeCategory, setActiveCategory] = useState<ExperienceCategory>("all");
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const spineProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const filteredRecords = useMemo(() => {
    if (activeCategory === "all") return EXPERIENCE_DATA;
    return EXPERIENCE_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <Section
      id="experience"
      surface="primary"
      eyebrow="05 / EXPERIENCE & ACHIEVEMENTS"
      title={
        <>
          Milestones &amp;{" "}
          <GradientText variant="violet">Verified Trajectory</GradientText>
        </>
      }
      description="A structured, editable record of education, coding achievements, platform engineering, and upcoming credentials."
    >
      <GlowEffect
        tone="violet"
        size="lg"
        className="pointer-events-none absolute -right-28 top-32 -z-10 opacity-18"
      />

      <Reveal>
        <div
          role="tablist"
          aria-label="Filter timeline records"
          className="mb-12 flex flex-wrap items-center gap-2"
        >
          {EXPERIENCE_FILTERS.map((filter) => {
            const count =
              filter.id === "all"
                ? EXPERIENCE_DATA.length
                : EXPERIENCE_DATA.filter((item) => item.category === filter.id).length;
            const isActive = activeCategory === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-xs tracking-wider transition-all cursor-pointer",
                  isActive
                    ? "border-[#FF1744]/60 bg-[#B91C3B]/25 text-white shadow-[0_0_20px_-6px_rgba(255,23,68,0.6)]"
                    : "border-white/12 bg-[#171018]/65 text-[#A0A0AA] hover:border-[#B91C3B]/45 hover:text-white"
                )}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>
      </Reveal>

      <div ref={timelineRef} className="relative pl-8 sm:pl-14">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-[15px] top-3 w-[2px] rounded-full bg-white/10 sm:left-[23px]"
        />

        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineProgress }}
            className="absolute bottom-4 left-[15px] top-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#B91C3B] via-[#FF1744] to-[#FF647C] shadow-[0_0_14px_rgba(255,23,68,0.5)] sm:left-[23px]"
          />
        )}

        <div className="space-y-8">
          {filteredRecords.map((record, index) => {
            const Icon = CATEGORY_ICONS[record.category] ?? Layers;

            return (
              <motion.div
                key={record.id}
                initial={prefersReduced ? undefined : { opacity: 0, x: -16 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: EASE_OUT_EXPO,
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-8 top-6 z-10 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md sm:-left-14 sm:h-12 sm:w-12",
                    record.verified
                      ? "border-[#FF1744]/55 bg-[#110D12] text-[#FF647C] shadow-[0_0_20px_-4px_rgba(255,23,68,0.55)]"
                      : "border-white/18 bg-[#08080C] text-[#A0A0AA]"
                  )}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -left-2 top-10 hidden h-px w-4 sm:block",
                    record.verified
                      ? "bg-gradient-to-r from-[#FF1744]/70 to-[#B91C3B]/30"
                      : "bg-white/15"
                  )}
                />

                <GlassCard
                  padding="md"
                  className={cn(
                    record.verified
                      ? "border-[#B91C3B]/28"
                      : "border-dashed border-white/15 bg-[#110D12]/45"
                  )}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={record.verified ? "cyan" : "neutral"}>
                        {record.categoryLabel}
                      </Badge>
                      {record.verified ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#FF647C]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF1744]" />
                          Verified Record
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-[#6E6A75]">
                          Editable Template Slot
                        </span>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-white/10 bg-[#08080C]/80 px-3 py-1 font-mono text-xs text-[#DFDFE6] sm:self-auto">
                      <Calendar className="h-3.5 w-3.5 text-[#FF647C]" />
                      {record.dateLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                    {record.title}
                  </h3>

                  <p className="mt-1.5 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#FF647C]">
                    <Building2 className="h-3.5 w-3.5 text-[#B91C3B]" />
                    {record.organization}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#A0A0AA] sm:text-base">
                    {record.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {record.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-[#08080C]/75 px-2.5 py-1 font-mono text-[11px] text-[#DFDFE6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
