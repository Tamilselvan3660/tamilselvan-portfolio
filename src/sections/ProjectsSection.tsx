"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  PROJECT_FILTERS,
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from "@/config/projects";
import { EASE_OUT_EXPO } from "@/animations/variants";
import { Reveal } from "@/animations/MotionPrimitives";
import { GradientText } from "@/components/ui/GradientText";
import { GlowEffect } from "@/components/ui/GlowEffect";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Section } from "@/layouts/Section";
import { cn } from "@/utils/cn";

const ProjectDetailModal = dynamic(
  () =>
    import("@/components/projects/ProjectDetailModal").then(
      (mod) => mod.ProjectDetailModal
    ),
  { ssr: false }
);

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <Section
      id="projects"
      surface="secondary"
      eyebrow="04 / SELECTED WORK"
      title={
        <>
          Cinematic <GradientText variant="aurora">Project Showcase</GradientText>
        </>
      }
      description="Full-stack platforms and AI-powered engineering systems built with scalable architecture, structured workflows, and real-world problem solving."
    >
      <GlowEffect
        tone="violet"
        size="lg"
        className="pointer-events-none absolute -left-32 top-24 -z-10 opacity-22"
      />

      <Reveal>
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center gap-2.5"
        >
          {PROJECT_FILTERS.map((filter) => {
            const count =
              filter.id === "all"
                ? PROJECTS_DATA.length
                : PROJECTS_DATA.filter((p) => p.category === filter.id).length;
            const isActive = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs tracking-wider transition-all duration-200 cursor-pointer",
                  isActive
                    ? "border-[#FF1744]/65 bg-gradient-to-r from-[#B91C3B]/35 to-[#FF1744]/25 text-white shadow-[0_0_24px_-6px_rgba(255,23,68,0.65)]"
                    : "border-white/12 bg-[#171018]/65 text-[#A0A0AA] hover:border-[#B91C3B]/45 hover:text-white"
                )}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-2">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.55,
              delay: idx * 0.08,
              ease: EASE_OUT_EXPO,
            }}
          >
            <ProjectCard
              project={project}
              onOpenModal={(item) => setSelectedProject(item)}
            />
          </motion.div>
        ))}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}
