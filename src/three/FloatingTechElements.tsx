"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createSymbolTexture, createTechBadgeTexture } from "./textures";

interface FloatingTechElementsProps {
  onHoverObject?: (label: string | null) => void;
  reducedMotion?: boolean;
}

const SYMBOLS = [
  { symbol: "</>", color: "#FF1744", pos: [-1.32, 1.56, -0.48] as [number, number, number], phase: 0.4 },
  { symbol: "{ }", color: "#B91C3B", pos: [1.45, 0.45, 0.55] as [number, number, number], phase: 1.8 },
  { symbol: "=>", color: "#FF647C", pos: [-1.55, 0.25, 0.62] as [number, number, number], phase: 3.1 },
  { symbol: "λ", color: "#FF1744", pos: [0.08, 1.72, -0.75] as [number, number, number], phase: 4.7 },
];

const TECH_NODES = [
  { code: "AI", sub: "LLM / RAG", accent: "#FF1744", pos: [-1.95, 0.45, 0.35] as [number, number, number], phase: 0.7 },
  { code: "TS", sub: "STRICT", accent: "#FF647C", pos: [-1.08, 1.28, 0.32] as [number, number, number], phase: 2.2 },
  { code: "3D", sub: "WEBGL", accent: "#B91C3B", pos: [1.96, 0.58, 0.28] as [number, number, number], phase: 3.6 },
  { code: "NX", sub: "FULLSTACK", accent: "#FF1744", pos: [1.22, 1.48, 0.22] as [number, number, number], phase: 5.0 },
];

export function FloatingTechElements({
  onHoverObject,
  reducedMotion = false,
}: FloatingTechElementsProps) {
  const symbolTextures = useMemo(
    () => SYMBOLS.map((s) => createSymbolTexture(s.symbol, s.color)),
    []
  );
  const techTextures = useMemo(
    () => TECH_NODES.map((t) => createTechBadgeTexture(t.code, t.sub, t.accent)),
    []
  );

  useEffect(() => {
    return () => {
      symbolTextures.forEach((tex) => tex.dispose());
      techTextures.forEach((tex) => tex.dispose());
    };
  }, [symbolTextures, techTextures]);

  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const symbolRefs = useRef<Array<THREE.Mesh | null>>([]);
  const techRefs = useRef<Array<THREE.Group | null>>([]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    SYMBOLS.forEach((item, idx) => {
      const mesh = symbolRefs.current[idx];
      if (!mesh) return;

      const isHovered = hoveredKey === `sym-${idx}`;
      const floatY = reducedMotion ? 0 : Math.sin(t * 1.4 + item.phase) * 0.06;
      mesh.position.y = THREE.MathUtils.damp(mesh.position.y, item.pos[1] + floatY, 6, delta);
      if (!reducedMotion) {
        mesh.rotation.y = Math.sin(t * 0.6 + item.phase) * 0.25;
      }
      const targetScale = isHovered ? 1.24 : 1;
      mesh.scale.setScalar(THREE.MathUtils.damp(mesh.scale.x, targetScale, 8, delta));
    });

    TECH_NODES.forEach((item, idx) => {
      const group = techRefs.current[idx];
      if (!group) return;

      const isHovered = hoveredKey === `tech-${idx}`;
      const floatY = reducedMotion ? 0 : Math.cos(t * 1.2 + item.phase) * 0.055;
      group.position.y = THREE.MathUtils.damp(group.position.y, item.pos[1] + floatY, 6, delta);
      if (!reducedMotion) {
        group.rotation.y = Math.sin(t * 0.75 + item.phase) * 0.28;
      }
      const targetScale = isHovered ? 1.18 : 1;
      group.scale.setScalar(THREE.MathUtils.damp(group.scale.x, targetScale, 8, delta));
    });
  });

  return (
    <group>
      {SYMBOLS.map((item, idx) => (
        <mesh
          key={item.symbol}
          ref={(el) => {
            symbolRefs.current[idx] = el;
          }}
          position={item.pos}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredKey(`sym-${idx}`);
            document.body.style.cursor = "pointer";
            onHoverObject?.(`SYMBOL · ${item.symbol}`);
          }}
          onPointerOut={() => {
            setHoveredKey(null);
            document.body.style.cursor = "auto";
            onHoverObject?.(null);
          }}
        >
          <planeGeometry args={[0.34, 0.34]} />
          <meshBasicMaterial
            map={symbolTextures[idx]}
            transparent
            opacity={hoveredKey === `sym-${idx}` ? 1 : 0.84}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}

      {TECH_NODES.map((item, idx) => {
        const isHovered = hoveredKey === `tech-${idx}`;
        return (
          <group
            key={item.code}
            ref={(el) => {
              techRefs.current[idx] = el;
            }}
            position={item.pos}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredKey(`tech-${idx}`);
              document.body.style.cursor = "pointer";
              onHoverObject?.(`STACK · ${item.code} (${item.sub})`);
            }}
            onPointerOut={() => {
              setHoveredKey(null);
              document.body.style.cursor = "auto";
              onHoverObject?.(null);
            }}
          >
            <mesh>
              <planeGeometry args={[0.36, 0.36]} />
              <meshBasicMaterial
                map={techTextures[idx]}
                transparent
                opacity={isHovered ? 1 : 0.9}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
            <mesh position={[0, 0, -0.015]}>
              <ringGeometry args={[0.2, 0.215, 24]} />
              <meshBasicMaterial
                color={item.accent}
                transparent
                opacity={isHovered ? 0.75 : 0.28}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

