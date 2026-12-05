"use client";

import Image from "next/image";
import { useState } from "react";
import { Cpu, Layers } from "lucide-react";
import type { ProjectItem } from "@/config/projects";
import { cn } from "@/utils/cn";

interface ProjectPreviewVisualProps {
  project: ProjectItem;
  className?: string;
}

const GRADIENT_ACCENTS: Record<ProjectItem["accentGradient"], string> = {
  "blue-violet": "from-[#B91C3B]/28 via-[#FF1744]/14 to-[#08080C]",
  "violet-cyan": "from-[#FF1744]/24 via-[#B91C3B]/18 to-[#08080C]",
  "cyan-blue": "from-[#FF647C]/22 via-[#B91C3B]/18 to-[#08080C]",
  aurora: "from-[#B91C3B]/28 via-[#FF1744]/18 to-[#FF647C]/12",
};

export function ProjectPreviewVisual({ project, className }: ProjectPreviewVisualProps) {
  const [imgError, setImgError] = useState(false);
  const hasAuthenticImage = Boolean(project.previewImage) && !imgError;

  return (
    <div
      data-preserve-dark="true"
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#B91C3B]/30 bg-[#08080C]",
        className
      )}
    >
      {hasAuthenticImage && project.previewImage ? (
        <Image
          src={project.previewImage}
          alt={`${project.title} preview screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          onError={() => setImgError(true)}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      ) : (
        <div
          className={cn(
            "relative flex h-full w-full flex-col justify-between bg-gradient-to-br p-5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]",
            GRADIENT_ACCENTS[project.accentGradient]
          )}
        >
          <div
            aria-hidden="true"
            className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-60"
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#B91C3B]" />
              <span className="h-2 w-2 rounded-full bg-[#FF1744]" />
              <span className="h-2 w-2 rounded-full bg-[#FF647C]" />
            </div>
            <span className="rounded-full border border-white/15 bg-[#08080C]/80 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#A0A0AA] backdrop-blur-md">
              ARCHITECTURE PREVIEW · SCREENSHOT PENDING
            </span>
          </div>

          <div className="relative z-10 my-auto flex items-center justify-between gap-4 rounded-xl border border-[#B91C3B]/30 bg-[#08080C]/80 p-4 backdrop-blur-md">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF647C]">
                {project.index} {"//"} {project.categoryLabel}
              </p>
              <p className="mt-1 truncate font-display text-lg font-bold text-white sm:text-xl">
                {project.title}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.technologyStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#B91C3B]/25 bg-[#171018]/85 px-2 py-0.5 font-mono text-[10px] text-[#DFDFE6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FF1744]/40 bg-[#B91C3B]/20 text-[#FF647C] shadow-[0_0_24px_-6px_rgba(255,23,68,0.55)] sm:flex">
              {project.category === "ai" ? (
                <Cpu className="h-7 w-7" />
              ) : (
                <Layers className="h-7 w-7" />
              )}
            </div>
          </div>

          <div className="relative z-10 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#B91C3B] via-[#FF1744] to-[#FF647C]" />
          </div>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080C]/65 via-transparent to-transparent"
      />
    </div>
  );
}
