"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Line } from "@react-three/drei";
import * as THREE from "three";
import type { Theme } from "@/components/ThemeProvider";

export type SkillIllustrationKind =
  | "code"
  | "analytics"
  | "neural"
  | "database"
  | "engineering"
  | "toolchain";

interface SkillIllustrationProps {
  kind: SkillIllustrationKind;
  theme: Theme;
  reducedMotion: boolean;
  hovered: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

interface Palette {
  primary: string;
  secondary: string;
  accent: string;
  body: string;
  frame: string;
  edge: string;
  lineColor: string;
  emissivePrimary: number;
  emissiveAccent: number;
  metalness: number;
  roughness: number;
}

function getThemePalette(theme: Theme): Palette {
  if (theme === "light") {
    // Editorial pearl / ice-blue / slate-ink / soft lavender + restrained blush accents
    return {
      primary: "#34548C", // refined slate-cobalt
      secondary: "#7B66B8", // soft editorial lavender
      accent: "#C98BAF", // restrained dusty-blush accent
      body: "#F4F1FA", // soft pearl-lavender surface
      frame: "#263650", // deep ink slate for crisp edges
      edge: "#8C9CB8", // cool chrome-slate rim
      lineColor: "#425B8C",
      emissivePrimary: 0.12,
      emissiveAccent: 0.2,
      metalness: 0.42,
      roughness: 0.22,
    };
  }
  // Dark mode: midnight plum / navy / chrome-lilac / subtle dusty-pink highlights
  return {
    primary: "#2F3D75", // refined deep cobalt-navy
    secondary: "#B9A4E8", // soft lilac
    accent: "#C98BAF", // dusty pink accent
    body: "#231D33", // deep plum housing
    frame: "#171522", // midnight frame
    edge: "#E8DCEB", // subtle pearl-chrome edge
    lineColor: "#78B7E8", // cool ice-blue connectors for technical balance
    emissivePrimary: 0.34,
    emissiveAccent: 0.56,
    metalness: 0.64,
    roughness: 0.18,
  };
}

/**
 * Reusable procedural toothed gear shape for Engineering & Toolchain illustrations.
 */
function createGearGeometry(
  teeth: number,
  innerRadius: number,
  outerRadius: number,
  toothDepth: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.32;
    const a3 = a0 + step * 0.62;
    const a4 = a0 + step * 0.72;

    const rBase = outerRadius;
    const rTip = outerRadius + toothDepth;

    const p0x = Math.cos(a0) * rBase;
    const p0y = Math.sin(a0) * rBase;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * rBase, Math.sin(a1) * rBase);
    shape.lineTo(Math.cos(a2) * rTip, Math.sin(a2) * rTip);
    shape.lineTo(Math.cos(a3) * rTip, Math.sin(a3) * rTip);
    shape.lineTo(Math.cos(a4) * rBase, Math.sin(a4) * rBase);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

/* -------------------------------------------------------------------------- */
/* 1. CORE LANGUAGES — Terminal window + floating 3D </> brackets + particles */
/* -------------------------------------------------------------------------- */
function CodeIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const bracketLeftRef = useRef<THREE.Group | null>(null);
  const bracketRightRef = useRef<THREE.Group | null>(null);
  const slashRef = useRef<THREE.Mesh | null>(null);
  const particlesRef = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (bracketLeftRef.current) {
      bracketLeftRef.current.position.x = -0.84 - Math.sin(t * 1.4) * 0.05;
    }
    if (bracketRightRef.current) {
      bracketRightRef.current.position.x = 0.84 + Math.sin(t * 1.4) * 0.05;
    }
    if (slashRef.current) {
      slashRef.current.rotation.z = -0.32 + Math.sin(t * 1.1) * 0.06;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.25;
    }
  });

  const codeLineWidths = [0.76, 0.56, 0.88, 0.48];

  return (
    <group scale={0.95}>
      {/* Sleek beveled terminal frame */}
      <RoundedBox args={[2.08, 1.38, 0.14]} radius={0.1} smoothness={3} position={[0, -0.02, -0.26]}>
        <meshStandardMaterial
          color={palette.frame}
          roughness={palette.roughness + 0.06}
          metalness={palette.metalness}
        />
      </RoundedBox>
      {/* Inner recessed terminal screen */}
      <RoundedBox args={[1.9, 1.06, 0.05]} radius={0.06} smoothness={2} position={[0, -0.1, -0.18]}>
        <meshStandardMaterial
          color={palette.body}
          roughness={0.35}
          metalness={0.15}
        />
      </RoundedBox>
      {/* Terminal window dots */}
      {[-0.78, -0.64, -0.5].map((x, idx) => (
        <mesh key={x} position={[x, 0.54, -0.17]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshStandardMaterial
            color={idx === 0 ? "#f472b6" : idx === 1 ? "#f5a54a" : palette.accent}
            emissive={idx === 0 ? "#f472b6" : idx === 1 ? "#f5a54a" : palette.accent}
            emissiveIntensity={palette.emissiveAccent * 0.9}
          />
        </mesh>
      ))}
      {/* Subtle syntax lines on terminal */}
      {codeLineWidths.map((w, i) => (
        <RoundedBox
          key={i}
          args={[w, 0.065, 0.03]}
          radius={0.02}
          smoothness={2}
          position={[-0.75 + w / 2 + (i === 1 || i === 3 ? 0.18 : 0), 0.14 - i * 0.2, -0.14]}
        >
          <meshStandardMaterial
            color={i % 2 === 0 ? palette.accent : palette.secondary}
            emissive={i % 2 === 0 ? palette.accent : palette.secondary}
            emissiveIntensity={palette.emissivePrimary}
            roughness={0.25}
          />
        </RoundedBox>
      ))}

      {/* Foreground 3D `<` bracket */}
      <group ref={bracketLeftRef} position={[-0.84, 0.04, 0.22]}>
        <RoundedBox args={[0.5, 0.12, 0.14]} radius={0.04} rotation={[0, 0, 0.58]} position={[0, 0.13, 0]}>
          <meshStandardMaterial
            color={palette.primary}
            emissive={palette.primary}
            emissiveIntensity={palette.emissivePrimary}
            roughness={palette.roughness}
            metalness={palette.metalness}
          />
        </RoundedBox>
        <RoundedBox args={[0.5, 0.12, 0.14]} radius={0.04} rotation={[0, 0, -0.58]} position={[0, -0.13, 0]}>
          <meshStandardMaterial
            color={palette.primary}
            emissive={palette.primary}
            emissiveIntensity={palette.emissivePrimary}
            roughness={palette.roughness}
            metalness={palette.metalness}
          />
        </RoundedBox>
      </group>

      {/* Center 3D `/` slash */}
      <mesh ref={slashRef} position={[0, 0.04, 0.26]} rotation={[0, 0, -0.32]}>
        <boxGeometry args={[0.11, 0.72, 0.14]} />
        <meshStandardMaterial
          color={palette.accent}
          emissive={palette.accent}
          emissiveIntensity={palette.emissiveAccent}
          roughness={0.2}
          metalness={palette.metalness}
        />
      </mesh>

      {/* Foreground 3D `>` bracket */}
      <group ref={bracketRightRef} position={[0.84, 0.04, 0.22]}>
        <RoundedBox args={[0.5, 0.12, 0.14]} radius={0.04} rotation={[0, 0, -0.58]} position={[0, 0.13, 0]}>
          <meshStandardMaterial
            color={palette.secondary}
            emissive={palette.secondary}
            emissiveIntensity={palette.emissivePrimary}
            roughness={palette.roughness}
            metalness={palette.metalness}
          />
        </RoundedBox>
        <RoundedBox args={[0.5, 0.12, 0.14]} radius={0.04} rotation={[0, 0, 0.58]} position={[0, -0.13, 0]}>
          <meshStandardMaterial
            color={palette.secondary}
            emissive={palette.secondary}
            emissiveIntensity={palette.emissivePrimary}
            roughness={palette.roughness}
            metalness={palette.metalness}
          />
        </RoundedBox>
      </group>

      {/* Subtle floating code block particles */}
      <group ref={particlesRef}>
        {[
          [-1.12, 0.62, 0.35],
          [1.08, -0.56, 0.3],
          [0.95, 0.66, -0.15],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} rotation={[0.4, 0.6, 0]}>
            <boxGeometry args={[0.11, 0.11, 0.11]} />
            <meshStandardMaterial
              color={idx === 1 ? palette.secondary : palette.accent}
              emissive={idx === 1 ? palette.secondary : palette.accent}
              emissiveIntensity={palette.emissiveAccent * 0.8}
              roughness={0.22}
              metalness={0.5}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. DATA & ANALYTICS — 3D Bar Chart + Pie Slice Ring + Connected Trend Line */
/* -------------------------------------------------------------------------- */
function AnalyticsIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const barRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pieRef = useRef<THREE.Group | null>(null);

  const bars = useMemo(
    () => [
      { x: -0.78, h: 0.48, color: "primary" },
      { x: -0.39, h: 0.86, color: "accent" },
      { x: 0.0, h: 0.68, color: "secondary" },
      { x: 0.39, h: 1.18, color: "accent" },
      { x: 0.78, h: 0.94, color: "primary" },
    ],
    []
  );

  const trendPoints = useMemo<[number, number, number][]>(
    () => [
      [-0.78, -0.05, 0.36],
      [-0.39, 0.34, 0.36],
      [0.0, 0.16, 0.36],
      [0.39, 0.64, 0.36],
      [0.78, 0.42, 0.36],
    ],
    []
  );

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    bars.forEach((b, i) => {
      const m = barRefs.current[i];
      if (!m) return;
      const pulse = 1 + Math.sin(t * 1.45 + i * 0.7) * 0.08;
      m.scale.y = pulse;
      m.position.y = -0.68 + (b.h * pulse) / 2;
    });
    if (pieRef.current) {
      pieRef.current.rotation.z = t * 0.32;
    }
  });

  return (
    <group scale={0.94} position={[0, -0.02, 0]}>
      {/* Sleek chart base plate */}
      <RoundedBox args={[2.16, 0.12, 1.05]} radius={0.05} smoothness={2} position={[0, -0.74, 0]}>
        <meshStandardMaterial
          color={palette.frame}
          roughness={0.35}
          metalness={palette.metalness}
        />
      </RoundedBox>

      {/* Subtle back grid backdrop */}
      <RoundedBox args={[2.1, 1.38, 0.06]} radius={0.08} smoothness={2} position={[0, -0.04, -0.44]}>
        <meshStandardMaterial
          color={palette.body}
          roughness={0.4}
          metalness={0.12}
          transparent
          opacity={0.78}
        />
      </RoundedBox>

      {/* 3D Bar Chart columns */}
      {bars.map((b, i) => {
        const col =
          b.color === "accent"
            ? palette.accent
            : b.color === "secondary"
            ? palette.secondary
            : palette.primary;
        return (
          <mesh
            key={i}
            ref={(el) => {
              barRefs.current[i] = el;
            }}
            position={[b.x, -0.68 + b.h / 2, -0.02]}
          >
            <boxGeometry args={[0.26, b.h, 0.28]} />
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={palette.emissivePrimary}
              roughness={palette.roughness}
              metalness={palette.metalness}
            />
          </mesh>
        );
      })}

      {/* Connected trend line & glowing data vertices */}
      <Line
        points={trendPoints}
        color={palette.lineColor}
        lineWidth={2.2}
      />
      {trendPoints.map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[0.068, 14, 14]} />
          <meshStandardMaterial
            color={i === 3 ? "#ffffff" : palette.accent}
            emissive={palette.accent}
            emissiveIntensity={palette.emissiveAccent}
            roughness={0.15}
            metalness={0.5}
          />
        </mesh>
      ))}

      {/* Floating 3D donut / pie chart widget top-left */}
      <group ref={pieRef} position={[-0.86, 0.72, 0.24]} rotation={[0.28, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[0.23, 0.085, 14, 32, Math.PI * 1.25]} />
          <meshStandardMaterial
            color={palette.accent}
            emissive={palette.accent}
            emissiveIntensity={palette.emissivePrimary}
            roughness={0.22}
            metalness={palette.metalness}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI * 1.32]}>
          <torusGeometry args={[0.23, 0.085, 14, 24, Math.PI * 0.6]} />
          <meshStandardMaterial
            color={palette.secondary}
            emissive={palette.secondary}
            emissiveIntensity={palette.emissivePrimary}
            roughness={0.22}
            metalness={palette.metalness}
          />
        </mesh>
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. MACHINE LEARNING & AI — 3D Layered Neural Network + Signal Pulses       */
/* -------------------------------------------------------------------------- */
function NeuralIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ringRef = useRef<THREE.Mesh | null>(null);

  const layers = useMemo<[number, number, number][][]>(
    () => [
      // Input layer (3)
      [
        [-0.95, 0.52, 0.14],
        [-0.95, 0.0, -0.14],
        [-0.95, -0.52, 0.14],
      ],
      // Hidden layer (4)
      [
        [0, 0.72, -0.18],
        [0, 0.24, 0.24],
        [0, -0.24, -0.2],
        [0, -0.72, 0.18],
      ],
      // Output layer (2)
      [
        [0.95, 0.34, 0.08],
        [0.95, -0.34, -0.08],
      ],
    ],
    []
  );

  const edges = useMemo(() => {
    const list: { from: [number, number, number]; to: [number, number, number] }[] = [];
    for (const a of layers[0]) {
      for (const b of layers[1]) list.push({ from: a, to: b });
    }
    for (const a of layers[1]) {
      for (const b of layers[2]) list.push({ from: a, to: b });
    }
    return list;
  }, [layers]);

  const pulseEdges = useMemo(() => [edges[0], edges[5], edges[10], edges[14], edges[18]], [edges]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    pulseEdges.forEach((edge, i) => {
      const m = pulseRefs.current[i];
      if (!m || !edge) return;
      const p = (t * 0.52 + i * 0.23) % 1;
      m.position.set(
        THREE.MathUtils.lerp(edge.from[0], edge.to[0], p),
        THREE.MathUtils.lerp(edge.from[1], edge.to[1], p),
        THREE.MathUtils.lerp(edge.from[2], edge.to[2], p)
      );
    });
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.28;
    }
  });

  return (
    <group scale={0.96}>
      {/* Neural synapse connections */}
      {edges.map((edge, idx) => (
        <Line
          key={idx}
          points={[edge.from, edge.to]}
          color={palette.lineColor}
          lineWidth={1.1}
          transparent
          opacity={0.5}
        />
      ))}

      {/* Subtle orbiting AI halo around hidden layer */}
      <mesh ref={ringRef} rotation={[Math.PI * 0.42, 0.25, 0]}>
        <torusGeometry args={[1.05, 0.018, 10, 64]} />
        <meshStandardMaterial
          color={palette.accent}
          emissive={palette.accent}
          emissiveIntensity={palette.emissivePrimary}
          roughness={0.2}
          metalness={0.7}
          transparent
          opacity={0.62}
        />
      </mesh>

      {/* Nodes by layer */}
      {layers.map((layer, lIdx) =>
        layer.map((pos, nIdx) => {
          const color =
            lIdx === 0
              ? palette.primary
              : lIdx === 1
              ? palette.secondary
              : palette.accent;
          const radius = lIdx === 2 ? 0.16 : lIdx === 1 ? 0.135 : 0.125;
          return (
            <group key={`${lIdx}-${nIdx}`} position={pos}>
              <mesh>
                <sphereGeometry args={[radius, 18, 18]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={palette.emissivePrimary}
                  roughness={palette.roughness}
                  metalness={palette.metalness}
                />
              </mesh>
              <mesh>
                <sphereGeometry args={[radius * 1.38, 12, 12]} />
                <meshBasicMaterial
                  color={palette.edge}
                  wireframe
                  transparent
                  opacity={0.28}
                />
              </mesh>
            </group>
          );
        })
      )}

      {/* Traveling signal pulses */}
      {pulseEdges.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            pulseRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive={palette.accent}
            emissiveIntensity={1.1}
            roughness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. DATABASES — 3-Tier Stacked Database Cylinders + Flowing Data Packets    */
/* -------------------------------------------------------------------------- */
function DatabaseIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const layerRefs = useRef<(THREE.Group | null)[]>([]);
  const packetRefs = useRef<(THREE.Mesh | null)[]>([]);

  const layerYs = [0.54, 0, -0.54];

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    layerYs.forEach((baseY, idx) => {
      const g = layerRefs.current[idx];
      if (!g) return;
      g.position.y = baseY + Math.sin(t * 1.2 + idx * 0.85) * 0.045;
    });
    packetRefs.current.forEach((m, idx) => {
      if (!m) return;
      const p = (t * 0.55 + idx * 0.34) % 1;
      const angle = idx * ((Math.PI * 2) / 3);
      m.position.set(
        Math.cos(angle) * 1.06,
        -0.65 + p * 1.3,
        Math.sin(angle) * 0.38 + 0.1
      );
    });
  });

  return (
    <group scale={0.96}>
      {layerYs.map((y, idx) => (
        <group
          key={idx}
          ref={(el) => {
            layerRefs.current[idx] = el;
          }}
          position={[0, y, 0]}
        >
          {/* Cylinder body */}
          <mesh>
            <cylinderGeometry args={[0.84, 0.84, 0.34, 36]} />
            <meshStandardMaterial
              color={idx === 1 ? palette.primary : palette.frame}
              roughness={palette.roughness + 0.05}
              metalness={palette.metalness}
            />
          </mesh>
          {/* Top cap disc */}
          <mesh position={[0, 0.175, 0]}>
            <cylinderGeometry args={[0.81, 0.81, 0.03, 36]} />
            <meshStandardMaterial
              color={palette.body}
              roughness={0.28}
              metalness={0.35}
            />
          </mesh>
          {/* Bright rim collar */}
          <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.84, 0.032, 12, 48]} />
            <meshStandardMaterial
              color={idx === 0 ? palette.accent : palette.secondary}
              emissive={idx === 0 ? palette.accent : palette.secondary}
              emissiveIntensity={palette.emissivePrimary}
              roughness={0.2}
              metalness={0.75}
            />
          </mesh>
          {/* Subtle front status LEDs */}
          {[0.08, 0.24].map((x, li) => (
            <mesh key={li} position={[x, 0, 0.835]}>
              <sphereGeometry args={[0.042, 10, 10]} />
              <meshStandardMaterial
                color={li === 0 ? palette.accent : palette.secondary}
                emissive={li === 0 ? palette.accent : palette.secondary}
                emissiveIntensity={palette.emissiveAccent}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Vertical data bus rails */}
      {[-0.98, 0.98].map((x, idx) => (
        <Line
          key={idx}
          points={[
            [x, -0.68, 0.1],
            [x, 0.68, 0.1],
          ]}
          color={palette.lineColor}
          lineWidth={1.5}
          transparent
          opacity={0.55}
        />
      ))}

      {/* Flowing data packet cubes */}
      {[0, 1, 2].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            packetRefs.current[idx] = el;
          }}
        >
          <boxGeometry args={[0.11, 0.11, 0.11]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? palette.accent : palette.secondary}
            emissive={idx % 2 === 0 ? palette.accent : palette.secondary}
            emissiveIntensity={palette.emissiveAccent}
            roughness={0.18}
          />
        </mesh>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. ENGINEERING — Interlocking 3D Gears + Modular Architecture Blocks       */
/* -------------------------------------------------------------------------- */
function EngineeringIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const bigGearRef = useRef<THREE.Mesh | null>(null);
  const smallGearRef = useRef<THREE.Mesh | null>(null);

  const bigGearGeo = useMemo(
    () => createGearGeometry(10, 0.24, 0.56, 0.14, 0.18),
    []
  );
  const smallGearGeo = useMemo(
    () => createGearGeometry(8, 0.16, 0.36, 0.12, 0.16),
    []
  );

  useEffect(() => {
    return () => {
      bigGearGeo.dispose();
      smallGearGeo.dispose();
    };
  }, [bigGearGeo, smallGearGeo]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (bigGearRef.current) bigGearRef.current.rotation.z += delta * 0.42;
    if (smallGearRef.current) smallGearRef.current.rotation.z -= delta * 0.525;
  });

  return (
    <group scale={0.96}>
      {/* Interlocking large primary gear */}
      <mesh
        ref={bigGearRef}
        geometry={bigGearGeo}
        position={[-0.36, 0.12, 0.08]}
      >
        <meshStandardMaterial
          color={palette.primary}
          emissive={palette.primary}
          emissiveIntensity={palette.emissivePrimary * 0.7}
          roughness={palette.roughness}
          metalness={palette.metalness + 0.15}
        />
      </mesh>

      {/* Interlocking counter-rotating secondary gear */}
      <mesh
        ref={smallGearRef}
        geometry={smallGearGeo}
        position={[0.56, -0.34, 0.14]}
        rotation={[0, 0, 0.2]}
      >
        <meshStandardMaterial
          color={palette.accent}
          emissive={palette.accent}
          emissiveIntensity={palette.emissivePrimary}
          roughness={palette.roughness}
          metalness={palette.metalness + 0.12}
        />
      </mesh>

      {/* Modular architecture blocks behind/beside gears */}
      <RoundedBox args={[0.56, 0.36, 0.18]} radius={0.05} position={[0.62, 0.52, -0.22]}>
        <meshStandardMaterial
          color={palette.secondary}
          emissive={palette.secondary}
          emissiveIntensity={palette.emissivePrimary * 0.8}
          roughness={0.28}
          metalness={palette.metalness}
        />
      </RoundedBox>
      <RoundedBox args={[0.64, 0.28, 0.16]} radius={0.05} position={[-0.64, -0.64, -0.22]}>
        <meshStandardMaterial
          color={palette.frame}
          roughness={0.34}
          metalness={palette.metalness}
        />
      </RoundedBox>

      {/* System bus connectors */}
      <Line
        points={[
          [-0.36, 0.12, -0.1],
          [0.62, 0.52, -0.15],
        ]}
        color={palette.lineColor}
        lineWidth={1.6}
      />
      <Line
        points={[
          [-0.36, 0.12, -0.1],
          [-0.64, -0.64, -0.15],
        ]}
        color={palette.lineColor}
        lineWidth={1.6}
      />
      <Line
        points={[
          [0.56, -0.34, -0.05],
          [0.62, 0.52, -0.15],
        ]}
        color={palette.accent}
        lineWidth={1.6}
      />

      {/* Glowing center hubs */}
      <mesh position={[-0.36, 0.12, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.08, 20]} />
        <meshStandardMaterial
          color={palette.accent}
          emissive={palette.accent}
          emissiveIntensity={palette.emissiveAccent}
        />
      </mesh>
      <mesh position={[0.56, -0.34, 0.24]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.08, 20]} />
        <meshStandardMaterial
          color={palette.secondary}
          emissive={palette.secondary}
          emissiveIntensity={palette.emissiveAccent}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. TOOLCHAIN — Connected CI/CD Pipeline Nodes + Build Progress Pulses      */
/* -------------------------------------------------------------------------- */
function ToolchainIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);
  const gearRef = useRef<THREE.Mesh | null>(null);

  const miniGearGeo = useMemo(
    () => createGearGeometry(7, 0.11, 0.24, 0.08, 0.1),
    []
  );

  useEffect(() => {
    return () => {
      miniGearGeo.dispose();
    };
  }, [miniGearGeo]);

  const stages = useMemo(
    () => [
      { pos: [-0.88, -0.06, 0] as [number, number, number], color: "primary" },
      { pos: [0, 0.24, 0.14] as [number, number, number], color: "secondary" },
      { pos: [0.88, -0.06, 0] as [number, number, number], color: "accent" },
    ],
    []
  );

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (pulseRef.current) {
      const p = (t * 0.48) % 1;
      if (p < 0.5) {
        const k = p * 2;
        pulseRef.current.position.set(
          THREE.MathUtils.lerp(stages[0].pos[0], stages[1].pos[0], k),
          THREE.MathUtils.lerp(stages[0].pos[1], stages[1].pos[1], k),
          THREE.MathUtils.lerp(stages[0].pos[2], stages[1].pos[2], k)
        );
      } else {
        const k = (p - 0.5) * 2;
        pulseRef.current.position.set(
          THREE.MathUtils.lerp(stages[1].pos[0], stages[2].pos[0], k),
          THREE.MathUtils.lerp(stages[1].pos[1], stages[2].pos[1], k),
          THREE.MathUtils.lerp(stages[1].pos[2], stages[2].pos[2], k)
        );
      }
    }
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.55;
    if (gearRef.current) gearRef.current.rotation.z -= delta * 0.65;
  });

  return (
    <group scale={0.96}>
      {/* Pipeline connector rails */}
      <Line
        points={[stages[0].pos, stages[1].pos, stages[2].pos]}
        color={palette.lineColor}
        lineWidth={2.8}
      />

      {/* Secondary lower return feedback loop */}
      <Line
        points={[
          [0.88, -0.28, -0.08],
          [0.45, -0.62, -0.08],
          [-0.45, -0.62, -0.08],
          [-0.88, -0.28, -0.08],
        ]}
        color={palette.accent}
        lineWidth={1.6}
        transparent
        opacity={0.62}
      />

      {/* 3 CI/CD Pipeline Stage Nodes (Build -> Test -> Deploy) */}
      {stages.map((st, idx) => {
        const col =
          st.color === "accent"
            ? palette.accent
            : st.color === "secondary"
            ? palette.secondary
            : palette.primary;
        return (
          <group key={idx} position={st.pos}>
            <RoundedBox args={[0.52, 0.52, 0.24]} radius={0.09} smoothness={3}>
              <meshStandardMaterial
                color={col}
                emissive={col}
                emissiveIntensity={palette.emissivePrimary}
                roughness={palette.roughness}
                metalness={palette.metalness}
              />
            </RoundedBox>
            {/* Stage center icon mark */}
            {idx === 0 && (
              <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.12, 0.12, 0.05, 6]} />
                <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.5} />
              </mesh>
            )}
            {idx === 1 && (
              <mesh ref={ringRef} position={[0, 0, 0.14]}>
                <torusGeometry args={[0.13, 0.032, 10, 24, Math.PI * 1.45]} />
                <meshStandardMaterial color="#ffffff" emissive={palette.accent} emissiveIntensity={0.6} />
              </mesh>
            )}
            {idx === 2 && (
              <mesh position={[0, 0, 0.14]} rotation={[0, 0, -Math.PI / 2]}>
                <coneGeometry args={[0.12, 0.2, 3]} />
                <meshStandardMaterial color="#ffffff" emissive={palette.accent} emissiveIntensity={0.5} />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Mini automation gear floating top-right */}
      <mesh ref={gearRef} geometry={miniGearGeo} position={[0.92, 0.58, -0.1]}>
        <meshStandardMaterial
          color={palette.frame}
          roughness={0.3}
          metalness={palette.metalness + 0.15}
        />
      </mesh>

      {/* Container cube floating top-left (Docker/Build artifact symbol) */}
      <RoundedBox args={[0.28, 0.24, 0.24]} radius={0.04} position={[-0.9, 0.56, -0.12]} rotation={[0.35, 0.5, 0]}>
        <meshStandardMaterial
          color={palette.accent}
          emissive={palette.accent}
          emissiveIntensity={palette.emissivePrimary}
          roughness={0.22}
          metalness={0.55}
        />
      </RoundedBox>

      {/* Traveling build-status pulse along pipeline */}
      <mesh ref={pulseRef} position={stages[0].pos}>
        <sphereGeometry args={[0.085, 14, 14]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={palette.accent}
          emissiveIntensity={1.2}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Unified animated rig with smooth float, gentle sway, mouse tilt & hover    */
/* -------------------------------------------------------------------------- */
export function SkillIllustration({
  kind,
  theme,
  reducedMotion,
  hovered,
  pointerRef,
}: SkillIllustrationProps) {
  const rigRef = useRef<THREE.Group | null>(null);
  const palette = useMemo(() => getThemePalette(theme), [theme]);

  useFrame((state) => {
    if (!rigRef.current) return;
    const t = state.clock.getElapsedTime();

    if (reducedMotion) {
      rigRef.current.position.y = 0;
      rigRef.current.rotation.set(0.08, -0.12, 0);
      rigRef.current.scale.setScalar(hovered ? 1.04 : 1);
      return;
    }

    // Gentle front-facing sway so the illustration stays unmistakable
    const baseRotY = Math.sin(t * 0.65) * 0.26;
    const baseRotX = Math.cos(t * 0.5) * 0.08 + 0.08;
    const mx = pointerRef.current.x;
    const my = pointerRef.current.y;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      baseRotY + mx * 0.42,
      0.08
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      baseRotX - my * 0.28,
      0.08
    );
    rigRef.current.position.y = THREE.MathUtils.lerp(
      rigRef.current.position.y,
      Math.sin(t * 1.15) * 0.065 + (hovered ? 0.06 : 0),
      0.08
    );
    const targetScale = hovered ? 1.08 : 1;
    const nextScale = THREE.MathUtils.lerp(
      rigRef.current.scale.x,
      targetScale,
      0.1
    );
    rigRef.current.scale.setScalar(nextScale);
  });

  return (
    <group ref={rigRef}>
      {kind === "code" && (
        <CodeIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
      {kind === "analytics" && (
        <AnalyticsIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
      {kind === "neural" && (
        <NeuralIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
      {kind === "database" && (
        <DatabaseIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
      {kind === "engineering" && (
        <EngineeringIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
      {kind === "toolchain" && (
        <ToolchainIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
    </group>
  );
}
