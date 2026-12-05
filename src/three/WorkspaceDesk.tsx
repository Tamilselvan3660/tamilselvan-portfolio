"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { createDeskMatTexture, createMonitorTexture } from "./textures";

interface WorkspaceDeskProps {
  onHoverObject?: (label: string | null) => void;
  reducedMotion?: boolean;
}

const KEY_ROWS = 4;
const KEY_COLS = 14;
const TOTAL_KEYS = KEY_ROWS * KEY_COLS;

/**
 * Central futuristic developer desk featuring an ultrawide monitor, instanced mechanical
 * keyboard, sculpted mouse, and glowing AI core dock in Midnight Black + Crimson.
 */
export function WorkspaceDesk({ onHoverObject, reducedMotion = false }: WorkspaceDeskProps) {
  const monitorTexture = useMemo(() => createMonitorTexture(), []);
  const deskMatTexture = useMemo(() => createDeskMatTexture(), []);

  useEffect(() => {
    return () => {
      monitorTexture.dispose();
      deskMatTexture.dispose();
    };
  }, [monitorTexture, deskMatTexture]);

  const [hoveredMonitor, setHoveredMonitor] = useState(false);
  const [hoveredCore, setHoveredCore] = useState(false);

  const monitorGroupRef = useRef<THREE.Group>(null);
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const coreOrbRef = useRef<THREE.Mesh>(null);
  const coreRingRef = useRef<THREE.Mesh>(null);
  const keycapsRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const mesh = keycapsRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let idx = 0;

    for (let row = 0; row < KEY_ROWS; row++) {
      for (let col = 0; col < KEY_COLS; col++) {
        const x = (col - (KEY_COLS - 1) / 2) * 0.072;
        const z = (row - (KEY_ROWS - 1) / 2) * 0.072;
        dummy.position.set(x, 0, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);

        if (row === 0 && col === 0) {
          color.set("#FF1744");
        } else if (row === KEY_ROWS - 1 && col >= 4 && col <= 9) {
          color.set("#B91C3B");
        } else if (col === KEY_COLS - 1) {
          color.set("#FF647C");
        } else {
          color.set("#1C151D");
        }
        mesh.setColorAt(idx, color);
        idx++;
      }
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    if (monitorGroupRef.current) {
      const targetY = hoveredMonitor ? 0.035 : 0;
      monitorGroupRef.current.position.y = THREE.MathUtils.damp(
        monitorGroupRef.current.position.y,
        targetY,
        6,
        delta
      );
    }

    if (screenMatRef.current) {
      const targetEmissive = hoveredMonitor ? 1.25 : 0.92;
      screenMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        screenMatRef.current.emissiveIntensity,
        targetEmissive,
        6,
        delta
      );
    }

    if (!reducedMotion) {
      const t = state.clock.elapsedTime;
      if (coreOrbRef.current) {
        coreOrbRef.current.position.y = 0.27 + Math.sin(t * 2.1) * 0.025;
        coreOrbRef.current.rotation.y = t * 0.85;
      }
      if (coreRingRef.current) {
        coreRingRef.current.rotation.z = t * 0.65;
        coreRingRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 1.1) * 0.2;
      }
    }
  });

  const handleCursor = (active: boolean, label: string | null) => {
    document.body.style.cursor = active ? "pointer" : "auto";
    onHoverObject?.(active ? label : null);
  };

  return (
    <group position={[0, -0.35, 0]}>
      <RoundedBox args={[3.5, 0.09, 1.65]} radius={0.03} smoothness={3} position={[0, 0, 0]} receiveShadow>
        <meshStandardMaterial color="#110D12" metalness={0.58} roughness={0.34} />
      </RoundedBox>

      <mesh position={[0, -0.052, 0.78]}>
        <boxGeometry args={[3.1, 0.016, 0.025]} />
        <meshStandardMaterial color="#FF1744" emissive="#FF1744" emissiveIntensity={2.0} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.052, -0.78]}>
        <boxGeometry args={[3.1, 0.016, 0.025]} />
        <meshStandardMaterial color="#B91C3B" emissive="#B91C3B" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>

      {[
        [-1.52, -0.44, 0.62],
        [1.52, -0.44, 0.62],
        [-1.52, -0.44, -0.62],
        [1.52, -0.44, -0.62],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]}>
          <boxGeometry args={[0.07, 0.8, 0.07]} />
          <meshStandardMaterial color="#171018" metalness={0.7} roughness={0.28} />
        </mesh>
      ))}

      {[-1.52, 1.52].map((x, idx) => (
        <mesh key={idx} position={[x, -0.82, 0]}>
          <boxGeometry args={[0.06, 0.04, 1.32]} />
          <meshStandardMaterial color="#171018" metalness={0.75} roughness={0.25} />
        </mesh>
      ))}

      <mesh position={[-0.08, 0.048, 0.22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.95, 0.86]} />
        <meshStandardMaterial map={deskMatTexture} roughness={0.65} metalness={0.18} />
      </mesh>

      <group
        ref={monitorGroupRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredMonitor(true);
          handleCursor(true, "MAIN IDE · NEURAL WORKSPACE");
        }}
        onPointerOut={() => {
          setHoveredMonitor(false);
          handleCursor(false, null);
        }}
      >
        <RoundedBox args={[0.62, 0.025, 0.34]} radius={0.01} smoothness={2} position={[0, 0.058, -0.42]}>
          <meshStandardMaterial color="#1B131C" metalness={0.8} roughness={0.22} />
        </RoundedBox>
        <mesh position={[0, 0.38, -0.48]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[0.1, 0.62, 0.045]} />
          <meshStandardMaterial color="#171018" metalness={0.78} roughness={0.25} />
        </mesh>

        <RoundedBox args={[2.18, 1.06, 0.065]} radius={0.024} smoothness={3} position={[0, 0.78, -0.38]}>
          <meshStandardMaterial color="#120E14" metalness={0.74} roughness={0.28} />
        </RoundedBox>

        <mesh position={[0, 0.78, -0.418]}>
          <boxGeometry args={[1.75, 0.03, 0.012]} />
          <meshStandardMaterial color="#FF1744" emissive="#FF1744" emissiveIntensity={2.3} toneMapped={false} />
        </mesh>

        <mesh position={[0, 0.78, -0.344]}>
          <planeGeometry args={[2.06, 0.94]} />
          <meshStandardMaterial
            ref={screenMatRef}
            map={monitorTexture}
            emissive="#ffffff"
            emissiveMap={monitorTexture}
            emissiveIntensity={0.92}
            roughness={0.2}
            metalness={0.08}
          />
        </mesh>
      </group>

      <group position={[-0.18, 0.065, 0.24]} rotation={[0.04, 0.03, 0]}>
        <RoundedBox args={[1.08, 0.032, 0.36]} radius={0.012} smoothness={2}>
          <meshStandardMaterial color="#140F16" metalness={0.65} roughness={0.3} />
        </RoundedBox>
        <instancedMesh ref={keycapsRef} args={[undefined, undefined, TOTAL_KEYS]} position={[0, 0.025, 0]}>
          <boxGeometry args={[0.056, 0.024, 0.056]} />
          <meshStandardMaterial roughness={0.35} metalness={0.25} />
        </instancedMesh>
      </group>

      <group position={[0.62, 0.068, 0.26]} rotation={[0, -0.1, 0]}>
        <RoundedBox args={[0.14, 0.042, 0.23]} radius={0.018} smoothness={2}>
          <meshStandardMaterial color="#18111A" metalness={0.55} roughness={0.28} />
        </RoundedBox>
        <mesh position={[0, 0.022, -0.05]}>
          <boxGeometry args={[0.018, 0.01, 0.042]} />
          <meshStandardMaterial color="#FF1744" emissive="#FF1744" emissiveIntensity={2.1} toneMapped={false} />
        </mesh>
      </group>

      <group
        position={[1.28, 0.055, 0.05]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredCore(true);
          handleCursor(true, "AI INFERENCE CORE · ONLINE");
        }}
        onPointerOut={() => {
          setHoveredCore(false);
          handleCursor(false, null);
        }}
      >
        <mesh position={[0, 0.025, 0]}>
          <cylinderGeometry args={[0.16, 0.19, 0.05, 24]} />
          <meshStandardMaterial color="#171018" metalness={0.78} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.054, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.13, 0.009, 12, 32]} />
          <meshStandardMaterial color="#FF1744" emissive="#FF1744" emissiveIntensity={hoveredCore ? 3.0 : 1.8} toneMapped={false} />
        </mesh>
        <mesh ref={coreOrbRef} position={[0, 0.27, 0]}>
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial
            color="#B91C3B"
            emissive="#FF1744"
            emissiveIntensity={hoveredCore ? 2.6 : 1.5}
            metalness={0.35}
            roughness={0.15}
            toneMapped={false}
          />
        </mesh>
        <mesh ref={coreRingRef} position={[0, 0.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.145, 0.005, 8, 36]} />
          <meshStandardMaterial color="#FF647C" emissive="#FF647C" emissiveIntensity={1.8} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

