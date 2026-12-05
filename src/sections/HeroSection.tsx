"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, MessageSquare } from "lucide-react";
import { EASE_OUT_EXPO } from "@/animations/variants";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/layouts/Container";
import { WorkspaceFallback } from "@/three/WorkspaceFallback";

const HeroWorkspaceCanvas = dynamic(
  () => import("@/three/HeroWorkspaceCanvas").then((mod) => mod.HeroWorkspaceCanvas),
  {
    ssr: false,
    loading: () => <WorkspaceFallback reason="loading" />,
  }
);

const HERO_ROLES = [
  "Full Stack Developer",
  "AI Engineer",
  "Creative Technologist",
];

/**
 * Interactive 3D Hero section featuring Tamilselvan's introduction, staggered motion,
 * working CTAs, and lazy-loaded Three.js developer workspace.
 */
export function HeroSection() {
  const prefersReduced = Boolean(useReducedMotion());

  const makeRevealProps = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE_OUT_EXPO },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-dvh items-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-24 lg:pb-20"
    >
      <Container className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-20 lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-[#08080C]/70 blur-2xl"
          />

          <motion.div {...makeRevealProps(0.04)}>
            <Badge tone="cyan" pulse>
              {SITE_CONFIG.availability}
            </Badge>
          </motion.div>

          <motion.h1
            {...makeRevealProps(0.12)}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.15rem]"
          >
            Hi, I&apos;m{" "}
            <GradientText variant="aurora" className="drop-shadow-[0_0_28px_rgba(255,23,68,0.32)]">
              Tamilselvan
            </GradientText>
            .
          </motion.h1>

          <motion.div
            {...makeRevealProps(0.2)}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs font-medium tracking-wider text-[#DFDFE6] sm:text-sm"
          >
            {HERO_ROLES.map((role, index) => (
              <span key={role} className="inline-flex items-center gap-3">
                <span className="text-white">{role}</span>
                {index < HERO_ROLES.length - 1 && (
                  <span aria-hidden="true" className="text-[#FF1744]">
                    |
                  </span>
                )}
              </span>
            ))}
          </motion.div>

          <motion.p
            {...makeRevealProps(0.28)}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#A0A0AA] sm:text-lg"
          >
            {SITE_CONFIG.tagline}
          </motion.p>

          <motion.div
            {...makeRevealProps(0.36)}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Button
              variant="primary"
              size="lg"
              href="#projects"
              rightIcon={<ArrowDownRight className="h-4 w-4" />}
            >
              Explore My Projects
            </Button>

            {SITE_CONFIG.resumePath && (
              <Button
                variant="secondary"
                size="lg"
                href={SITE_CONFIG.resumePath}
                download={SITE_CONFIG.resumeFileName}
                leftIcon={<Download className="h-4 w-4 text-[#FF647C]" />}
              >
                Download Resume
              </Button>
            )}

            <Button
              variant="cyan"
              size="lg"
              href="#contact"
              leftIcon={<MessageSquare className="h-4 w-4" />}
            >
              Let&apos;s Connect
            </Button>
          </motion.div>

          <motion.div
            {...makeRevealProps(0.44)}
            className="mt-10 grid max-w-md grid-cols-3 gap-5 border-t border-white/10 pt-6"
          >
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                Full Stack
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#A0A0AA]">
                Next · Node · DB
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                Applied AI
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#A0A0AA]">
                LLMs · Agents
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                3D Web
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#A0A0AA]">
                Three · GLSL
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...(prefersReduced
            ? {}
            : {
                initial: { opacity: 0, scale: 0.96 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.8, delay: 0.18, ease: EASE_OUT_EXPO },
              })}
          className="relative z-10 lg:col-span-6"
        >
          <HeroWorkspaceCanvas />
        </motion.div>
      </Container>
    </section>
  );
}
