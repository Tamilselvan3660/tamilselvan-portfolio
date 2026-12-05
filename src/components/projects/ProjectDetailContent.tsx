"use client";

import {
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  GitBranch,
  ImageIcon,
  Layers,
  Lightbulb,
  MessageSquare,
  Rocket,
  ShieldAlert,
} from "lucide-react";
import Image from "next/image";
import { ParallaxMedia } from "@/animations/ParallaxMedia";
import type { ProjectItem } from "@/config/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProjectPreviewVisual } from "./ProjectPreviewVisual";

interface ProjectDetailContentProps {
  project: ProjectItem;
  onNavigateContact?: () => void;
}

/**
 * Shared deep-dive project breakdown used inside both the Project Detail Modal and
 * the dedicated /projects/[slug] route.
 */
export function ProjectDetailContent({
  project,
  onNavigateContact,
}: ProjectDetailContentProps) {
  return (
    <div className="space-y-8">
      {/* Hero Preview + Title */}
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone="cyan">{project.index}</Badge>
          <Badge tone="violet">{project.categoryLabel}</Badge>
        </div>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {project.title}
        </h2>
        <p className="mt-1.5 font-mono text-xs tracking-wider text-[#A0A0AA] sm:text-sm">
          {project.subtitle}
        </p>
        <p className="mt-4 text-base leading-relaxed text-[#DFDFE6]">
          {project.overview}
        </p>

        <div className="mt-6 overflow-hidden rounded-xl">
          <ParallaxMedia offset={8}>
            <ProjectPreviewVisual project={project} />
          </ParallaxMedia>
        </div>
      </div>

      {/* Verified Deployment / Repo Links Row */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#B91C3B]/25 bg-[#08080C]/75 p-4">
        {project.liveDemoUrl ? (
          <Button
            variant="primary"
            size="sm"
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
          >
            Open Live Demo
          </Button>
        ) : (
          <Badge tone="neutral">Live Demo: Pending Deployment</Badge>
        )}

        {project.githubUrl ? (
          <Button
            variant="secondary"
            size="sm"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            leftIcon={<GitBranch className="h-3.5 w-3.5 text-[#FF647C]" />}
          >
            GitHub Repository
          </Button>
        ) : (
          <Badge tone="neutral">GitHub Repository: Private / Local</Badge>
        )}

        <Button
          variant="cyan"
          size="sm"
          scrollTarget="contact"
          onClick={onNavigateContact}
          leftIcon={<MessageSquare className="h-3.5 w-3.5" />}
          className="sm:ml-auto"
        >
          Request Architecture Walkthrough
        </Button>
      </div>

      {/* Problem Statement & Proposed Solution */}
      <div className="grid gap-5 md:grid-cols-2">
        <GlassCard padding="md" interactive={false}>
          <div className="flex items-center gap-2 text-[#FF647C]">
            <ShieldAlert className="h-4 w-4" />
            <h3 className="font-display text-lg font-semibold text-white">
              Problem Statement
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#A0A0AA]">
            {project.details.problemStatement}
          </p>
        </GlassCard>

        <GlassCard padding="md" interactive={false}>
          <div className="flex items-center gap-2 text-[#FF1744]">
            <Lightbulb className="h-4 w-4" />
            <h3 className="font-display text-lg font-semibold text-white">
              Proposed Solution
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#A0A0AA]">
            {project.details.proposedSolution}
          </p>
        </GlassCard>
      </div>

      {/* System Architecture */}
      <GlassCard padding="md" interactive={false}>
        <div className="flex items-center gap-2 text-[#FF647C]">
          <Layers className="h-4 w-4" />
          <h3 className="font-display text-lg font-semibold text-white">
            System Architecture
          </h3>
        </div>
        <p className="mt-2 text-sm text-[#DFDFE6]">{project.technicalArchitecture}</p>
        <ul className="mt-4 space-y-2.5">
          {project.details.systemArchitecture.map((layer) => (
            <li
              key={layer}
              className="flex items-start gap-2.5 rounded-lg border border-white/8 bg-[#08080C]/70 p-3 text-sm text-[#A0A0AA]"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1744]" />
              <span>{layer}</span>
            </li>
          ))}
        </ul>
      </GlassCard>

      {/* Important Features & Technical Implementation */}
      <div className="grid gap-5 md:grid-cols-2">
        <GlassCard padding="md" interactive={false}>
          <div className="flex items-center gap-2 text-[#FF647C]">
            <CheckCircle2 className="h-4 w-4" />
            <h3 className="font-display text-lg font-semibold text-white">
              Important Features
            </h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-[#A0A0AA]">
            {project.details.importantFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B91C3B]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard padding="md" interactive={false}>
          <div className="flex items-center gap-2 text-[#FF1744]">
            <Code2 className="h-4 w-4" />
            <h3 className="font-display text-lg font-semibold text-white">
              Technical Implementation
            </h3>
          </div>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A0A0AA]">
            {project.details.technicalImplementation.map((note) => (
              <p key={note}>{note}</p>
            ))}
            <div className="border-t border-white/10 pt-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF647C]">
                Key Challenge
              </p>
              <p className="mt-1 text-sm text-[#DFDFE6]">
                {project.keyEngineeringChallenge}
              </p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Technology Stack */}
      <GlassCard padding="md" interactive={false}>
        <div className="flex items-center gap-2 text-[#FF647C]">
          <Cpu className="h-4 w-4" />
          <h3 className="font-display text-lg font-semibold text-white">
            Technology Stack &amp; Contribution
          </h3>
        </div>
        <p className="mt-2 text-sm text-[#A0A0AA]">{project.myContribution}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologyStack.map((tech) => (
            <Badge key={tech} tone="blue">
              {tech}
            </Badge>
          ))}
        </div>
      </GlassCard>

      {/* Screenshots (Authentic Only) */}
      <GlassCard padding="md" interactive={false}>
        <div className="flex items-center gap-2 text-[#FF647C]">
          <ImageIcon className="h-4 w-4" />
          <h3 className="font-display text-lg font-semibold text-white">
            Screenshots
          </h3>
        </div>

        {project.details.screenshots.length > 0 ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.details.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-xl border border-white/12 bg-[#08080C]"
              >
                <div className="relative aspect-video w-full">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-3 font-mono text-xs text-[#A0A0AA]">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-[#B91C3B]/30 bg-[#08080C]/65 p-6 text-center">
            <p className="font-mono text-xs text-[#A0A0AA]">
              No authentic screenshots attached yet. Drop verified captures under{" "}
              <code className="text-[#FF647C]">public/images/projects/</code> and register them
              in <code className="text-[#FF1744]">src/config/projects.ts</code>.
            </p>
          </div>
        )}
      </GlassCard>

      {/* Future Improvements */}
      <GlassCard padding="md" interactive={false}>
        <div className="flex items-center gap-2 text-[#FF1744]">
          <Rocket className="h-4 w-4" />
          <h3 className="font-display text-lg font-semibold text-white">
            Future Improvements
          </h3>
        </div>
        <ul className="mt-4 space-y-2.5 text-sm text-[#A0A0AA]">
          {project.details.futureImprovements.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF647C]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}
