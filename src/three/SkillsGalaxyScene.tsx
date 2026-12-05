"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import {
  SKILL_CATEGORIES,
  SKILLS_DATA,
  getCategoryMeta,
  type SkillCategoryId,
  type SkillItem,
} from "@/config/skills";
import { createSkillBadgeTexture } from "./skillsTextures";

interface SkillsGalaxySceneProps {
  activeCategory: SkillCategoryId;
  hoveredSkillId: string | null;
  selectedSkillId: string | null;
  onHoverSkill: (skill: SkillItem | null) => void;
  onSelectSkill: (skill: SkillItem) => void;
  reducedMotion?: boolean;
}

interface NodeLayout {
  skill: SkillItem;
  index: number;
  radius: number;
  baseAngle: number;
  speed: number;
  tiltEuler: THREE.Euler;
  accent: string;
}

const STAR_COUNT = 120;

function seeded(seed: number): number {
  const x = Math.sin(seed * 19.31 + 41.17) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Interactive 3D Skills Galaxy with tilted orbital shells, single-draw-call neural links,
 * floating Billboard tech icons, and Blue/Violet atmospheric lighting.
 */
export function SkillsGalaxyScene({
  activeCategory,
  hoveredSkillId,
  selectedSkillId,
  onHoverSkill,
  onSelectSkill,
  reducedMotion = false,
}: SkillsGalaxySceneProps) {
  const coreRef = useRef<THREE.Mesh>(null);
  const coreRingRef = useRef<THREE.Mesh>(null);
  const nodeGroupRefs = useRef<Array<THREE.Group | null>>([]);
  const starsRef = useRef<THREE.InstancedMesh>(null);
  const linesGeometryRef = useRef<THREE.BufferGeometry>(null);

  // Pre-compute deterministic orbital placement for all 25 skills
  const nodeLayouts = useMemo<NodeLayout[]>(() => {
    const grouped = new Map<string, SkillItem[]>();
    SKILL_CATEGORIES.forEach((cat) => grouped.set(cat.id, []));
    SKILLS_DATA.forEach((skill) => {
      grouped.get(skill.category)?.push(skill);
    });

    const layouts: NodeLayout[] = [];
    SKILLS_DATA.forEach((skill, idx) => {
      const cat = getCategoryMeta(skill.category);
      const siblings = grouped.get(skill.category) ?? [skill];
      const siblingIndex = siblings.findIndex((s) => s.id === skill.id);
      const angleStep = (Math.PI * 2) / siblings.length;
      const categoryOffset =
        SKILL_CATEGORIES.findIndex((c) => c.id === cat.id) * 0.65;

      layouts.push({
        skill,
        index: idx,
        radius: cat.orbitRadius,
        baseAngle: siblingIndex * angleStep + categoryOffset,
        speed: cat.orbitSpeed,
        tiltEuler: new THREE.Euler(...cat.orbitTilt),
        accent: cat.accent,
      });
    });

    return layouts;
  }, []);

  // Build unique edge pairs (related skills + hub connections)
  const edges = useMemo<Array<[number, number]>>(() => {
    const idToIndex = new Map<string, number>();
    SKILLS_DATA.forEach((s, idx) => idToIndex.set(s.id, idx));

    const pairs = new Set<string>();
    const result: Array<[number, number]> = [];

    SKILLS_DATA.forEach((skill, a) => {
      skill.relatedIds.forEach((targetId) => {
        const b = idToIndex.get(targetId);
        if (b === undefined) return;
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (!pairs.has(key)) {
          pairs.add(key);
          result.push([a, b]);
        }
      });
    });

    return result;
  }, []);

  // Generate procedural CanvasTextures once and dispose cleanly on unmount
  const badgeTextures = useMemo(() => {
    return SKILLS_DATA.map((skill) => {
      const cat = getCategoryMeta(skill.category);
      return createSkillBadgeTexture(skill.shortCode, skill.name, cat.accent);
    });
  }, []);

  useEffect(() => {
    return () => {
      badgeTextures.forEach((tex) => tex.dispose());
    };
  }, [badgeTextures]);

  // Pre-allocate scratch math buffers for zero-GC useFrame updates
  const nodePositions = useMemo(
    () => SKILLS_DATA.map(() => new THREE.Vector3()),
    []
  );
  const linePositionsBuffer = useMemo(
    () => new Float32Array((edges.length + SKILLS_DATA.length) * 6),
    [edges.length]
  );
  const lineColorsBuffer = useMemo(
    () => new Float32Array((edges.length + SKILLS_DATA.length) * 6),
    [edges.length]
  );

  // Initialize instanced galaxy starfield once
  useEffect(() => {
    const mesh = starsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const palette = ["#B91C3B", "#FF1744", "#FF647C"];

    for (let i = 0; i < STAR_COUNT; i++) {
      const r = 3.8 + seeded(i * 5 + 1) * 4.5;
      const theta = seeded(i * 5 + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seeded(i * 5 + 3) - 1);
      dummy.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.65,
        r * Math.sin(phi) * Math.sin(theta)
      );
      dummy.scale.setScalar(0.015 + seeded(i * 5 + 4) * 0.025);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      color.set(palette[i % palette.length]);
      mesh.setColorAt(i, color);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);

  const orbitTimeRef = useRef(0);
  const tempVec = useMemo(() => new THREE.Vector3(), []);
  const colorBlue = useMemo(() => new THREE.Color("#B91C3B"), []);
  const colorViolet = useMemo(() => new THREE.Color("#FF647C"), []);
  const colorCyan = useMemo(() => new THREE.Color("#FF1744"), []);
  const colorDim = useMemo(() => new THREE.Color("#2D1C24"), []);

  useFrame((state, delta) => {
    // Pause orbital drift while hovering a node so clicking is effortless
    if (!reducedMotion && !hoveredSkillId) {
      orbitTimeRef.current += delta;
    }

    const t = orbitTimeRef.current;
    const elapsed = state.clock.elapsedTime;

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y = elapsed * 0.38;
      coreRef.current.rotation.x = Math.sin(elapsed * 0.3) * 0.2;
    }
    if (coreRingRef.current && !reducedMotion) {
      coreRingRef.current.rotation.z = -elapsed * 0.28;
    }

    // Update each skill node's 3D orbital position & smooth hover/filter scale
    nodeLayouts.forEach((layout) => {
      const angle = layout.baseAngle + t * layout.speed;
      tempVec.set(
        Math.cos(angle) * layout.radius,
        reducedMotion ? 0 : Math.sin(elapsed * 1.1 + layout.index) * 0.08,
        Math.sin(angle) * layout.radius
      );
      tempVec.applyEuler(layout.tiltEuler);
      nodePositions[layout.index].copy(tempVec);

      const group = nodeGroupRefs.current[layout.index];
      if (group) {
        group.position.copy(tempVec);

        const matchesFilter =
          activeCategory === "all" || layout.skill.category === activeCategory;
        const isFocused =
          hoveredSkillId === layout.skill.id || selectedSkillId === layout.skill.id;

        const targetScale = isFocused ? 1.28 : matchesFilter ? 1.0 : 0.72;
        const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 8, delta);
        group.scale.setScalar(nextScale);
      }
    });

    // Update single-draw-call LineSegments buffer for all hub & related connections
    const lineGeo = linesGeometryRef.current;
    if (lineGeo) {
      let ptr = 0;

      // 1) Related skill-to-skill links
      edges.forEach(([a, b]) => {
        const posA = nodePositions[a];
        const posB = nodePositions[b];
        const skillA = SKILLS_DATA[a];
        const skillB = SKILLS_DATA[b];

        const active =
          hoveredSkillId === skillA.id ||
          hoveredSkillId === skillB.id ||
          selectedSkillId === skillA.id ||
          selectedSkillId === skillB.id;

        const categoryVisible =
          activeCategory === "all" ||
          skillA.category === activeCategory ||
          skillB.category === activeCategory;

        const c = active ? colorCyan : categoryVisible ? colorViolet : colorDim;

        linePositionsBuffer[ptr] = posA.x;
        linePositionsBuffer[ptr + 1] = posA.y;
        linePositionsBuffer[ptr + 2] = posA.z;
        linePositionsBuffer[ptr + 3] = posB.x;
        linePositionsBuffer[ptr + 4] = posB.y;
        linePositionsBuffer[ptr + 5] = posB.z;

        lineColorsBuffer[ptr] = c.r;
        lineColorsBuffer[ptr + 1] = c.g;
        lineColorsBuffer[ptr + 2] = c.b;
        lineColorsBuffer[ptr + 3] = c.r;
        lineColorsBuffer[ptr + 4] = c.g;
        lineColorsBuffer[ptr + 5] = c.b;

        ptr += 6;
      });

      // 2) Subtle radial tethers from central core to matching nodes
      nodeLayouts.forEach((layout) => {
        const pos = nodePositions[layout.index];
        const matches =
          activeCategory === "all" || layout.skill.category === activeCategory;
        const c = matches ? colorBlue : colorDim;

        linePositionsBuffer[ptr] = 0;
        linePositionsBuffer[ptr + 1] = 0;
        linePositionsBuffer[ptr + 2] = 0;
        linePositionsBuffer[ptr + 3] = pos.x;
        linePositionsBuffer[ptr + 4] = pos.y;
        linePositionsBuffer[ptr + 5] = pos.z;

        lineColorsBuffer[ptr] = c.r * 0.45;
        lineColorsBuffer[ptr + 1] = c.g * 0.45;
        lineColorsBuffer[ptr + 2] = c.b * 0.45;
        lineColorsBuffer[ptr + 3] = c.r * 0.65;
        lineColorsBuffer[ptr + 4] = c.g * 0.65;
        lineColorsBuffer[ptr + 5] = c.b * 0.65;

        ptr += 6;
      });

      const posAttr = lineGeo.getAttribute("position") as THREE.BufferAttribute;
      const colAttr = lineGeo.getAttribute("color") as THREE.BufferAttribute;
      if (posAttr && colAttr) {
        posAttr.needsUpdate = true;
        colAttr.needsUpdate = true;
      }
    }
  });

  return (
    <>
      <fog attach="fog" args={["#08080C", 7.5, 18]} />

      {/* Midnight Black & Crimson Red Lighting */}
      <ambientLight intensity={0.52} color="#C9A6B0" />
      <pointLight position={[0, 0, 0]} intensity={8.0} distance={9} color="#FF1744" />
      <pointLight position={[4, 3, 4]} intensity={9.5} distance={14} color="#B91C3B" />
      <pointLight position={[-4, -2, -3]} intensity={7.5} distance={14} color="#FF647C" />

      {/* Drag-to-orbit without hijacking vertical page scrolling */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.55}
        dampingFactor={0.07}
        enableDamping
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.78}
      />

      {/* Central Neural Nucleus */}
      <group>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.38, 1]} />
          <meshStandardMaterial
            color="#B91C3B"
            emissive="#FF1744"
            emissiveIntensity={1.6}
            wireframe
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial
            color="#FF647C"
            emissive="#B91C3B"
            emissiveIntensity={2.1}
            toneMapped={false}
          />
        </mesh>
        <mesh ref={coreRingRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[0.62, 0.012, 12, 48]} />
          <meshBasicMaterial color="#FF1744" transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Tilted Orbital Rings */}
      {SKILL_CATEGORIES.map((cat) => {
        const isHighlighted =
          activeCategory === "all" || activeCategory === cat.id;
        return (
          <mesh
            key={cat.id}
            rotation={[
              Math.PI / 2 + cat.orbitTilt[0],
              cat.orbitTilt[1],
              cat.orbitTilt[2],
            ]}
          >
            <ringGeometry args={[cat.orbitRadius - 0.01, cat.orbitRadius + 0.01, 72]} />
            <meshBasicMaterial
              color={cat.accent}
              transparent
              opacity={isHighlighted ? 0.28 : 0.06}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}

      {/* Connected 3D Node Edges */}
      <lineSegments>
        <bufferGeometry ref={linesGeometryRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositionsBuffer, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColorsBuffer, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.52} />
      </lineSegments>

      {/* Instanced Starfield Dust */}
      <instancedMesh ref={starsRef} args={[undefined, undefined, STAR_COUNT]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial transparent opacity={0.65} toneMapped={false} />
      </instancedMesh>

      {/* 25 Floating Technology Icon Nodes */}
      {nodeLayouts.map((layout) => {
        const matchesFilter =
          activeCategory === "all" || layout.skill.category === activeCategory;
        const isFocused =
          hoveredSkillId === layout.skill.id || selectedSkillId === layout.skill.id;

        return (
          <group
            key={layout.skill.id}
            ref={(el) => {
              nodeGroupRefs.current[layout.index] = el;
            }}
          >
            <Billboard follow lockX={false} lockY={false} lockZ={false}>
              <mesh
                onPointerOver={(e) => {
                  e.stopPropagation();
                  document.body.style.cursor = "pointer";
                  onHoverSkill(layout.skill);
                }}
                onPointerOut={() => {
                  document.body.style.cursor = "auto";
                  onHoverSkill(null);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSkill(layout.skill);
                }}
              >
                <planeGeometry args={[0.64, 0.44]} />
                <meshBasicMaterial
                  map={badgeTextures[layout.index]}
                  transparent
                  opacity={isFocused ? 1 : matchesFilter ? 0.92 : 0.22}
                  depthWrite={false}
                />
              </mesh>

              {/* Glowing aura ring around active/hovered node */}
              {isFocused && (
                <mesh position={[0, 0, -0.02]}>
                  <ringGeometry args={[0.36, 0.39, 32]} />
                  <meshBasicMaterial
                    color={layout.accent}
                    transparent
                    opacity={0.85}
                    side={THREE.DoubleSide}
                  />
                </mesh>
              )}
            </Billboard>
          </group>
        );
      })}
    </>
  );
}

