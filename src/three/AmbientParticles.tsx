"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";

interface AmbientParticlesProps {
  reducedMotion?: boolean;
}

const PARTICLE_COUNT = 80;

interface ParticleSeed {
  x: number;
  y: number;
  z: number;
  scale: number;
  speed: number;
  phase: number;
  color: string;
}

function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function AmbientParticles({ reducedMotion = false }: AmbientParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo<ParticleSeed[]>(() => {
    const palette = ["#B91C3B", "#FF1744", "#FF647C"];
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: (seededValue(i * 3 + 1) - 0.5) * 8.5,
      y: seededValue(i * 3 + 2) * 3.4 - 0.7,
      z: (seededValue(i * 3 + 3) - 0.5) * 5.2 - 0.6,
      scale: 0.014 + seededValue(i * 7 + 4) * 0.022,
      speed: 0.35 + seededValue(i * 11 + 5) * 0.55,
      phase: seededValue(i * 13 + 6) * Math.PI * 2,
      color: palette[i % palette.length],
    }));
  }, []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const color = new THREE.Color();
    seeds.forEach((p, idx) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      color.set(p.color);
      mesh.setColorAt(idx, color);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [seeds, dummy]);

  useFrame((state) => {
    if (reducedMotion || !meshRef.current) return;
    const t = state.clock.elapsedTime;
    const mesh = meshRef.current;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = seeds[i];
      dummy.position.set(
        p.x + Math.cos(t * 0.25 + p.phase) * 0.08,
        p.y + Math.sin(t * p.speed + p.phase) * 0.14,
        p.z
      );
      const pulse = p.scale * (0.85 + Math.sin(t * 1.6 + p.phase) * 0.25);
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial toneMapped={false} transparent opacity={0.85} />
      </instancedMesh>

      <mesh position={[0, -1.17, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[10, 48]} />
        <MeshReflectorMaterial
          blur={[260, 80]}
          resolution={512}
          mixBlur={1}
          mixStrength={1.35}
          roughness={0.78}
          depthScale={1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#060609"
          metalness={0.62}
          mirror={0.38}
        />
      </mesh>

      <mesh position={[0, -1.16, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.35, 2.38, 64]} />
        <meshBasicMaterial color="#B91C3B" transparent opacity={0.28} />
      </mesh>
      <mesh position={[0, -1.16, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.45, 3.47, 64]} />
        <meshBasicMaterial color="#FF1744" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

