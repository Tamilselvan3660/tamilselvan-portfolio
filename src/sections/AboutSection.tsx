"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Bot,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  Lightbulb,
  MapPin,
  Rocket,
} from "lucide-react";
import { ParallaxMedia } from "@/animations/ParallaxMedia";
import { Reveal, StaggerGroup, StaggerItem } from "@/animations/MotionPrimitives";
import { AnimatedStat } from "@/components/ui/AnimatedStat";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowEffect } from "@/components/ui/GlowEffect";
import { GradientText } from "@/components/ui/GradientText";
import { ABOUT_DATA } from "@/config/about";
import { Section } from "@/layouts/Section";

const FOCUS_ICONS: Record<string, typeof Layers> = {
  fullstack: Layers,
  "agentic-ai": Bot,
  architecture: Cpu,
  "problem-solving": Lightbulb,
  aspirations: Rocket,
};

export function AboutSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Section
      id="about"
      surface="secondary"
      eyebrow={ABOUT_DATA.eyebrow}
      title={
        <>
          {ABOUT_DATA.headingPrefix}
          <GradientText variant="violet">{ABOUT_DATA.headingAccent}</GradientText>
        </>
      }
    >
      <GlowEffect
        tone="violet"
        size="lg"
        className="pointer-events-none absolute -right-28 top-12 -z-10 opacity-22"
      />

      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-5">
          <Reveal variant="scale">
            <div className="relative">
              <GlowEffect
                tone="violet"
                size="md"
                className="absolute -inset-4 -z-10 mx-auto my-auto opacity-40"
              />
              <GlassCard
                padding="sm"
                className="border-[#B91C3B]/35 bg-[#110D12]/85 transition-colors duration-500 hover:border-[#FF1744]/55"
              >
                <div
                  data-preserve-dark="true"
                  className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#08080C]"
                >
                  {!imageFailed ? (
                    <ParallaxMedia offset={8} className="h-full w-full">
                      <Image
                        src={ABOUT_DATA.profile.imageSrc}
                        alt={ABOUT_DATA.profile.imageAlt}
                        fill
                        quality={95}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 420px"
                        className="scale-[1.03] object-cover object-[50%_18%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                        onError={() => setImageFailed(true)}
                        priority={false}
                      />
                    </ParallaxMedia>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#110D12] via-[#08080C] to-[#171018] p-6 text-center">
                      <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#B91C3B]/50 bg-[#B91C3B]/20 font-display text-3xl font-bold text-white shadow-[0_0_28px_-6px_rgba(255,23,68,0.55)]">
                        T
                      </span>
                      <p className="mt-4 font-display text-lg font-semibold text-white">
                        {ABOUT_DATA.profile.name}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#A0A0AA]">
                        {ABOUT_DATA.profile.headline}
                      </p>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08080C] via-[#08080C]/78 to-transparent p-5 pt-14">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="font-display text-xl font-bold text-white">
                          {ABOUT_DATA.profile.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-[#DFDFE6]">
                          <MapPin className="h-3.5 w-3.5 text-[#FF647C]" />
                          {ABOUT_DATA.profile.location}
                        </p>
                      </div>
                      <Badge tone="violet" pulse>
                        {ABOUT_DATA.profile.statusLabel}
                      </Badge>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <GlassCard padding="md" className="border-[#B91C3B]/30">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B91C3B]/40 bg-[#B91C3B]/15 text-[#FF647C]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF647C]">
                      Education
                    </span>
                    <Badge tone="cyan">{ABOUT_DATA.education.period}</Badge>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {ABOUT_DATA.education.degree}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#DFDFE6]">
                    {ABOUT_DATA.education.institution}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A0A0AA]">
                    {ABOUT_DATA.education.focus}
                  </p>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>

        <div className="space-y-8 lg:col-span-7">
          <Reveal>
            <p className="font-display text-xl font-medium leading-relaxed text-white sm:text-2xl">
              &ldquo;{ABOUT_DATA.introduction}&rdquo;
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#A0A0AA]">
              {ABOUT_DATA.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ABOUT_DATA.stats.map((stat) => (
                <AnimatedStat key={stat.id} stat={stat} />
              ))}
            </div>
          </Reveal>

          <StaggerGroup className="grid gap-4 sm:grid-cols-2" stagger={0.06}>
            {ABOUT_DATA.focusAreas.map((area) => {
              const Icon = FOCUS_ICONS[area.id] ?? Compass;
              return (
                <StaggerItem
                  key={area.id}
                  className={area.id === "aspirations" ? "sm:col-span-2" : undefined}
                >
                  <GlassCard padding="sm" className="h-full">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#B91C3B]/40 bg-[#B91C3B]/15 text-[#FF647C]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-base font-semibold text-white">
                          {area.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] tracking-widest text-[#FF647C]">
                        {area.tag}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0AA]">
                      {area.summary}
                    </p>
                  </GlassCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>

      <div className="mt-20 border-t border-white/10 pt-16">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#FF647C]">
              {ABOUT_DATA.journey.eyebrow}
            </p>
            <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {ABOUT_DATA.journey.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A0A0AA] sm:text-base">
              {ABOUT_DATA.journey.subtitle}
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3" stagger={0.08}>
          {ABOUT_DATA.journey.milestones.map((milestone, index) => (
            <StaggerItem key={milestone.id}>
              <GlassCard padding="md" className="relative flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={index === 2 ? "cyan" : "violet"}>{milestone.period}</Badge>
                    <span className="font-mono text-xs text-[#6E6A75] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-lg font-semibold text-white">
                    {milestone.title}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-[#FF647C]">{milestone.context}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A0A0AA]">
                    {milestone.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {milestone.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[#DFDFE6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
