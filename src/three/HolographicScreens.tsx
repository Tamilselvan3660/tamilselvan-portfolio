"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createHoloScreenTexture } from "./textures";

interface HoloConfig {
  id: string;
  label: string;
  title: string;
  accent: string;
  lines: string[];
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number];
  phase: number;
}

const HOLO_SCREENS: HoloConfig[] = [
  {
    id: "ai-pipeline",
    label: "HOLO 01 · AI AGENT RUNTIME",
    title: "01 // NEURAL_ENGINE.ts",
    accent: "#FF1744",
    lines: [
      "const agent = new InferenceGraph();",
      "agent.embed(contextVectors);",
      "await agent.streamResponse({",
      "  model: 'multimodal-v2',",
      "  latency: '18ms'",
      "});",
    ],
    position: [-1.72, 0.92, -0.05],
    rotation: [0.04, 0.42, 0],
    size: [1.05, 0.66],
    phase: 0,
  },
  {
    id: "fullstack-api",
    label: "HOLO 02 · FULLSTACK EDGE API",
    title: "02 // EDGE_ROUTER.tsx",
    accent: "#B91C3B",
    lines: [
      "export async function POST(req) {",
      "  const payload = schema.parse(req);",
      "  const data = await db.execute();",
      "  return Response.json({",
      "    ok: true, status: 200",
      "  });",
      "}",
    ],
    position: [1.68, 1.02, -0.08],
    rotation: [0.03, -0.44, 0],
    size: [1.05, 0.66],
    phase: 2.1,
  },
  {
    id: "shader-core",
    label: "HOLO 03 · WEBGL SHADER CORE",
    title: "03 // FRESNEL_GLOW.glsl",
    accent: "#FF647C",
    lines: [
      "varying vec3 vNormal;",
      "void main() {",
      "  float rim = 1.0 - dot(vNormal, V);",
      "  vec3 col = mix(crimson, neon, rim);",
      "  gl_FragColor = vec4(col, 0.92);",
      "}",
    ],
    position: [0.95, 1.62, -0.62],
    rotation: [0.1, -0.22, 0],
    size: [0.92, 0.58],
    phase: 4.2,
  },
];

interface HolographicScreensProps {
  onHoverObject?: (label: string | null) => void;
  reducedMotion?: boolean;
}

export function HolographicScreens({
  onHoverObject,
  reducedMotion = false,
}: HolographicScreensProps) {
  const textures = useMemo(
    () => HOLO_SCREENS.map((cfg) => createHoloScreenTexture(cfg.title, cfg.accent, cfg.lines)),
    []
  );

  useEffect(() => {
    return () => {
      textures.forEach((tex) => tex.dispose());
    };
  }, [textures]);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const meshRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    HOLO_SCREENS.forEach((cfg, idx) => {
      const mesh = meshRefs.current[idx];
      if (!mesh) return;

      const isHovered = hoveredIndex === idx;
      const bob = reducedMotion ? 0 : Math.sin(t * 1.15 + cfg.phase) * 0.055;
      const targetY = cfg.position[1] + bob + (isHovered ? 0.05 : 0);
      const targetScale = isHovered ? 1.07 : 1;

      mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 6, delta);
      const nextScale = THREE.MathUtils.damp(mesh.scale.x, targetScale, 7, delta);
      mesh.scale.setScalar(nextScale);
    });
  });

  return (
    <group>
      {HOLO_SCREENS.map((cfg, idx) => {
        const isHovered = hoveredIndex === idx;
        return (
          <mesh
            key={cfg.id}
            ref={(el) => {
              meshRefs.current[idx] = el;
            }}
            position={cfg.position}
            rotation={cfg.rotation}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredIndex(idx);
              document.body.style.cursor = "pointer";
              onHoverObject?.(cfg.label);
            }}
            onPointerOut={() => {
              setHoveredIndex(null);
              document.body.style.cursor = "auto";
              onHoverObject?.(null);
            }}
          >
            <planeGeometry args={cfg.size} />
            <meshBasicMaterial
              map={textures[idx]}
              transparent
              opacity={isHovered ? 0.98 : 0.85}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}

