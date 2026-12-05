"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Maximize2,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import type { ProjectItem } from "@/config/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProjectPreviewVisual } from "./ProjectPreviewVisual";

interface ProjectCardProps {
  project: ProjectItem;
  onOpenModal: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onOpenModal }: ProjectCardProps) {
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 6;
    const rotateX = (0.5 - py) * 5;

    e.currentTarget.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--tilt-x", "0deg");
    e.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          "perspective(1100px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#B91C3B]/38 bg-[#171018]/68 p-5 shadow-[0_20px_50px_-14px_rgba(8,8,12,0.92)] backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#FF1744]/70 hover:shadow-[0_26px_64px_-14px_rgba(8,8,12,0.96),0_0_40px_-12px_rgba(255,23,68,0.42)] sm:p-6"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FF647C]/45 to-transparent"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 30%), rgba(185, 28, 59, 0.16), rgba(255, 23, 68, 0.06) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <ProjectPreviewVisual project={project} />

        <div className="mt-6 flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#FF647C]">
                {project.index}
              </span>
              <Badge tone="violet">{project.categoryLabel}</Badge>
            </div>
            <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#A0A0AA]">{project.subtitle}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#DFDFE6]">{project.overview}</p>

        <dl className="mt-5 space-y-3 rounded-xl border border-[#B91C3B]/20 bg-[#08080C]/65 p-4 text-xs leading-relaxed">
          <div>
            <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#FF647C]">
              <ShieldAlert className="h-3.5 w-3.5" />
              Problem Solved
            </dt>
            <dd className="mt-1 text-[#A0A0AA]">{project.problemSolved}</dd>
          </div>

          <div className="border-t border-white/8 pt-2.5">
            <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#FF1744]">
              <Wrench className="h-3.5 w-3.5" />
              My Contribution
            </dt>
            <dd className="mt-1 text-[#A0A0AA]">{project.myContribution}</dd>
          </div>

          <div className="border-t border-white/8 pt-2.5">
            <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#FF647C]">
              <Layers className="h-3.5 w-3.5" />
              Technical Architecture
            </dt>
            <dd className="mt-1 text-[#A0A0AA]">{project.technicalArchitecture}</dd>
          </div>

          <div className="border-t border-white/8 pt-2.5">
            <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white">
              <Cpu className="h-3.5 w-3.5 text-[#FF1744]" />
              Key Engineering Challenge
            </dt>
            <dd className="mt-1 text-[#A0A0AA]">{project.keyEngineeringChallenge}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6A75]">
            Technology Stack
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.technologyStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#B91C3B]/25 bg-[#110D12]/85 px-2.5 py-1 font-mono text-[11px] text-[#DFDFE6]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-white/10 bg-[#110D12]/65 p-3 font-mono text-xs sm:grid-cols-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A0A0AA]">Live Demo:</span>
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#FF647C] underline-offset-4 hover:underline"
              >
                Open App
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              <span className="text-[#6E6A75]">Pending Deployment</span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 sm:border-l sm:border-white/10 sm:pl-3">
            <span className="text-[#A0A0AA]">GitHub Repo:</span>
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#FF1744] underline-offset-4 hover:underline"
              >
                Source
                <GitBranch className="h-3 w-3" />
              </a>
            ) : (
              <span className="text-[#6E6A75]">Private / Local</span>
            )}
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onOpenModal(project)}
            leftIcon={<Maximize2 className="h-3.5 w-3.5" />}
            className="flex-1 sm:flex-none"
          >
            Inspect Architecture
          </Button>

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#B91C3B]/35 bg-[#110D12]/80 px-3.5 text-xs font-medium text-white transition-all hover:border-[#FF1744]/65 hover:text-[#FF647C]"
          >
            Full Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
