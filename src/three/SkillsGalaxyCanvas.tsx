"use client";

import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import { getCategoryMeta, type SkillCategoryId, type SkillItem } from "@/config/skills";
import { isWebGLSupported } from "@/utils/webgl";
import { Badge } from "@/components/ui/Badge";
import { SkillsGalaxyScene } from "./SkillsGalaxyScene";

interface ErrorBoundaryState {
  hasError: boolean;
}

class GalaxyErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SkillsGalaxyCanvasProps {
  activeCategory: SkillCategoryId;
  selectedSkill: SkillItem | null;
  onSelectSkill: (skill: SkillItem) => void;
  fallback: ReactNode;
}

/**
 * Viewport-throttled R3F Canvas hosting the 3D Skills Galaxy with live Hover HUD.
 */
export function SkillsGalaxyCanvas({
  activeCategory,
  selectedSkill,
  onSelectSkill,
  fallback,
}: SkillsGalaxyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isLowPower } = useMotionCapabilities();
  const [webglSupported] = useState<boolean>(() => isWebGLSupported());
  const [inViewport, setInViewport] = useState(true);
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webglSupported || isLowPower) {
    return <>{fallback}</>;
  }

  const frameloopMode = !inViewport ? "never" : reducedMotion ? "demand" : "always";
  const hoveredCategory = hoveredSkill ? getCategoryMeta(hoveredSkill.category) : null;

  return (
    <GalaxyErrorBoundary fallback={fallback}>
      <div
        ref={containerRef}
        data-preserve-dark="true"
        className="relative h-[500px] w-full overflow-hidden rounded-2xl border border-[#B91C3B]/30 bg-[#08080C]/90 shadow-[0_20px_60px_-15px_rgba(8,8,12,0.92)] lg:h-[560px]"
      >
        {/* Atmospheric Crimson radial depth behind canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(185,28,59,0.16),rgba(255,23,68,0.06)_45%,transparent_72%)]"
        />

        <Canvas
          dpr={[1, 1.5]}
          frameloop={frameloopMode}
          camera={{ position: [0, 2.3, 6.2], fov: 44, near: 0.1, far: 30 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          className="h-full w-full"
        >
          <Suspense fallback={null}>
            <SkillsGalaxyScene
              activeCategory={activeCategory}
              hoveredSkillId={hoveredSkill?.id ?? null}
              selectedSkillId={selectedSkill?.id ?? null}
              onHoverSkill={setHoveredSkill}
              onSelectSkill={onSelectSkill}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </Canvas>

        {/* Top-left Interaction Hint */}
        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#B91C3B]/35 bg-[#08080C]/80 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#A0A0AA] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#FF1744] shadow-[0_0_8px_#FF1744]" />
          DRAG TO ORBIT · HOVER TO INSPECT · CLICK NODE
        </div>

        {/* Live Hover Details Overlay */}
        {hoveredSkill && hoveredCategory && (
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 max-w-md rounded-2xl border border-[#FF1744]/45 bg-[#110D12]/94 p-4 shadow-[0_18px_40px_-10px_rgba(8,8,12,0.95)] backdrop-blur-xl sm:right-auto">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-white">
                {hoveredSkill.name}
              </h3>
              <Badge tone="cyan">{hoveredCategory.label}</Badge>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#DFDFE6]">
              {hoveredSkill.description}
            </p>
            {hoveredSkill.verifiedLevel && (
              <p className="mt-2 font-mono text-[11px] text-[#FF647C]">
                Level: {hoveredSkill.verifiedLevel}
              </p>
            )}
          </div>
        )}
      </div>
    </GalaxyErrorBoundary>
  );
}

