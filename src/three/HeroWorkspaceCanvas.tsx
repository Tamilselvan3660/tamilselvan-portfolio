"use client";

import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import { isWebGLSupported } from "@/utils/webgl";
import { cn } from "@/utils/cn";
import { WorkspaceDesk } from "./WorkspaceDesk";
import { HolographicScreens } from "./HolographicScreens";
import { FloatingTechElements } from "./FloatingTechElements";
import { AmbientParticles } from "./AmbientParticles";
import { CameraRig, type CameraPreset } from "./CameraRig";
import { InteractiveLighting } from "./InteractiveLighting";
import { WorkspaceFallback } from "./WorkspaceFallback";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <WorkspaceFallback reason="unsupported" />;
    }
    return this.props.children;
  }
}

const CAMERA_PRESETS: Array<{ id: CameraPreset; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "monitor", label: "IDE View" },
  { id: "core", label: "AI Core" },
];

export function HeroWorkspaceCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const { reducedMotion, isLowPower } = useMotionCapabilities();

  const [webglReady] = useState<boolean>(() => isWebGLSupported());
  const [inViewport, setInViewport] = useState(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("overview");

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

  if (isMobile || isLowPower) {
    return <WorkspaceFallback reason="mobile" />;
  }

  if (!webglReady) {
    return <WorkspaceFallback reason="unsupported" />;
  }

  const frameloopMode = !inViewport ? "never" : reducedMotion ? "demand" : "always";

  return (
    <div
      ref={containerRef}
      data-preserve-dark="true"
      className="relative h-[440px] w-full rounded-2xl bg-[#08080C]/92 sm:h-[500px] lg:h-[560px] xl:h-[600px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#B91C3B]/18 via-[#FF1744]/12 to-[#FF647C]/10 blur-[90px]"
      />

      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          frameloop={frameloopMode}
          camera={{ position: [0.18, 0.92, 4.85], fov: 42, near: 0.1, far: 30 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          className="h-full w-full touch-pan-y"
        >
          <fog attach="fog" args={["#08080C", 6.5, 16]} />

          <InteractiveLighting reducedMotion={reducedMotion} />
          <CameraRig preset={cameraPreset} reducedMotion={reducedMotion} />

          <Suspense fallback={null}>
            <group position={[0, -0.05, 0]}>
              <WorkspaceDesk onHoverObject={setHoveredLabel} reducedMotion={reducedMotion} />
              <HolographicScreens onHoverObject={setHoveredLabel} reducedMotion={reducedMotion} />
              <FloatingTechElements onHoverObject={setHoveredLabel} reducedMotion={reducedMotion} />
              <AmbientParticles reducedMotion={reducedMotion} />
            </group>
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#B91C3B]/35 bg-[#08080C]/80 p-1 backdrop-blur-md">
          {CAMERA_PRESETS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCameraPreset(item.id)}
              className={cn(
                "rounded-full px-3 py-1 font-mono text-[11px] tracking-wider transition-all cursor-pointer",
                cameraPreset === item.id
                  ? "bg-[#B91C3B]/45 text-white shadow-[0_0_16px_-4px_rgba(255,23,68,0.7)]"
                  : "text-[#A0A0AA] hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="rounded-full border border-[#B91C3B]/30 bg-[#08080C]/80 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#FF647C] backdrop-blur-md">
          {hoveredLabel ?? "MOVE POINTER · HOVER WORKSPACE"}
        </div>
      </div>
    </div>
  );
}

