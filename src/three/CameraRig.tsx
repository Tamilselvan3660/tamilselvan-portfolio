"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type CameraPreset = "overview" | "monitor" | "core";

interface CameraRigProps {
  preset: CameraPreset;
  reducedMotion?: boolean;
}

const PRESET_TARGETS: Record<
  CameraPreset,
  { pos: [number, number, number]; look: [number, number, number] }
> = {
  overview: { pos: [0.18, 0.92, 4.85], look: [0.0, 0.32, -0.15] },
  monitor: { pos: [0.0, 0.72, 3.1], look: [0.0, 0.44, -0.35] },
  core: { pos: [1.42, 0.65, 3.15], look: [0.95, 0.05, 0.05] },
};

export function CameraRig({ preset, reducedMotion = false }: CameraRigProps) {
  const lookTargetRef = useRef(new THREE.Vector3(0, 0.32, -0.15));

  useFrame((state, delta) => {
    const cfg = PRESET_TARGETS[preset];
    const cam = state.camera;
    const lookTarget = lookTargetRef.current;

    const heroSpan = typeof window !== "undefined" ? Math.max(window.innerHeight * 0.9, 640) : 800;
    const scrollT =
      typeof window !== "undefined" ? Math.min(1, Math.max(0, window.scrollY / heroSpan)) : 0;

    const parallaxX = reducedMotion ? 0 : state.pointer.x * 0.42;
    const parallaxY = reducedMotion ? 0 : state.pointer.y * 0.22;

    const targetX = cfg.pos[0] + parallaxX + scrollT * 0.75;
    const targetY = cfg.pos[1] + parallaxY + scrollT * 0.82;
    const targetZ = cfg.pos[2] - scrollT * 0.65;

    cam.position.set(
      THREE.MathUtils.damp(cam.position.x, targetX, 4.5, delta),
      THREE.MathUtils.damp(cam.position.y, targetY, 4.5, delta),
      THREE.MathUtils.damp(cam.position.z, targetZ, 4.5, delta)
    );

    lookTarget.set(
      THREE.MathUtils.damp(lookTarget.x, cfg.look[0] + scrollT * 0.15, 5, delta),
      THREE.MathUtils.damp(lookTarget.y, cfg.look[1] - scrollT * 0.15, 5, delta),
      THREE.MathUtils.damp(lookTarget.z, cfg.look[2], 5, delta)
    );

    cam.lookAt(lookTarget);
  });

  return null;
}

