"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface InteractiveLightingProps {
  reducedMotion?: boolean;
}

export function InteractiveLighting({ reducedMotion = false }: InteractiveLightingProps) {
  const cursorLightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !cursorLightRef.current) return;

    const targetX = state.pointer.x * 2.4;
    const targetY = 1.15 + state.pointer.y * 0.9;

    cursorLightRef.current.position.x = THREE.MathUtils.damp(
      cursorLightRef.current.position.x,
      targetX,
      6,
      delta
    );
    cursorLightRef.current.position.y = THREE.MathUtils.damp(
      cursorLightRef.current.position.y,
      targetY,
      6,
      delta
    );
  });

  return (
    <>
      <ambientLight intensity={0.42} color="#C9A6B0" />
      <directionalLight position={[3.5, 5.2, 4.2]} intensity={1.32} color="#F4E8EC" />
      <pointLight position={[-3.2, 2.1, -1.6]} intensity={7.8} distance={10} color="#B91C3B" />
      <pointLight position={[3.0, 1.4, -1.2]} intensity={5.4} distance={10} color="#FF647C" />
      <pointLight position={[0, 0.75, 0.35]} intensity={2.2} distance={4.5} color="#FF1744" />
      <pointLight
        ref={cursorLightRef}
        position={[0, 1.15, 1.65]}
        intensity={3.0}
        distance={5.5}
        color="#FF647C"
      />
    </>
  );
}

