"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import {
  EASE_OUT_EXPO,
  VIEWPORT_ONCE,
  fadeInScale,
  fadeInUp,
  staggerContainer,
  staggerItem,
} from "./variants";
import { cn } from "@/utils/cn";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  variant?: "up" | "scale";
  delay?: number;
  className?: string;
}

/**
 * Scroll-triggered reveal wrapper that automatically honors prefers-reduced-motion.
 */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className,
  ...props
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const baseVariant = variant === "scale" ? fadeInScale : fadeInUp;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: baseVariant.hidden,
        visible: {
          ...baseVariant.visible,
          transition: { duration: 0.6, delay, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}

/**
 * Coordinates staggered entrance animations across child StaggerItem elements.
 */
export function StaggerGroup({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.04,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={staggerContainer(stagger, delayChildren)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

/**
 * Child item animated sequentially within a StaggerGroup.
 */
export function StaggerItem({ children, className }: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={staggerItem} className={cn(className)}>
      {children}
    </motion.div>
  );
}

