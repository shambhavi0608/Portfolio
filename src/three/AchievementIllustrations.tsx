"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { Theme } from "@/components/ThemeProvider";

export type AchievementIllustrationKind =
  | "academic"
  | "builds"
  | "credentials"
  | "mentorship";

interface AchievementIllustrationProps {
  kind: AchievementIllustrationKind;
  theme: Theme;
  reducedMotion: boolean;
  hovered: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

interface Palette {
  frame: string;
  body: string;
  pearl: string;
  lilac: string;
  pink: string;
  blue: string;
  chrome: string;
  lineColor: string;
  emissiveSoft: number;
  emissiveAccent: number;
  metalness: number;
  roughness: number;
}

function getThemePalette(theme: Theme): Palette {
  if (theme === "light") {
    return {
      frame: "#263650", // dark ink slate
      body: "#E9DDFB", // soft lavender
      pearl: "#FFF8FA", // pearl white
      lilac: "#7B66B8", // crisp editorial lavender
      pink: "#C98BAF", // restrained blush/dusty pink
      blue: "#6FA3D6", // calm ice blue
      chrome: "#93A3BF",
      lineColor: "#425B8C",
      emissiveSoft: 0.1,
      emissiveAccent: 0.18,
      metalness: 0.36,
      roughness: 0.24,
    };
  }
  return {
    frame: "#171522", // midnight
    body: "#292033", // deep plum
    pearl: "#E8DCEB", // pearl highlight
    lilac: "#B9A4E8", // soft lilac
    pink: "#C98BAF", // dusty pink
    blue: "#78B7E8", // controlled ice-cyan highlight
    chrome: "#C6BDD0",
    lineColor: "#78B7E8",
    emissiveSoft: 0.26,
    emissiveAccent: 0.48,
    metalness: 0.62,
    roughness: 0.2,
  };
}

/* -------------------------------------------------------------------------- */
/* 1. ACADEMIC STANDING — Graduation Cap + Stacked Books + Academic Medal     */
/* -------------------------------------------------------------------------- */
function AcademicIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const tasselRef = useRef<THREE.Group | null>(null);
  const medalRef = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (tasselRef.current) {
      tasselRef.current.rotation.z = Math.sin(t * 1.5) * 0.08;
    }
    if (medalRef.current) {
      medalRef.current.position.y = -0.1 + Math.sin(t * 1.4 + 1) * 0.05;
      medalRef.current.rotation.y = Math.sin(t * 0.8) * 0.35;
    }
  });

  return (
    <group scale={0.94} position={[0, -0.04, 0]}>
      {/* Two stacked beveled academic books below */}
      <group position={[-0.08, -0.58, -0.06]} rotation={[0.05, 0.22, 0]}>
        {/* Bottom book cover */}
        <RoundedBox args={[1.48, 0.24, 1.04]} radius={0.04} smoothness={2}>
          <meshStandardMaterial
            color={palette.frame}
            roughness={0.34}
            metalness={palette.metalness}
          />
        </RoundedBox>
        {/* Cream pages inset */}
        <RoundedBox args={[1.38, 0.17, 0.96]} radius={0.02} smoothness={2} position={[0.06, 0, 0.04]}>
          <meshStandardMaterial color={palette.pearl} roughness={0.45} />
        </RoundedBox>

        {/* Top lavender book slightly angled */}
        <group position={[0.04, 0.23, 0]} rotation={[0, -0.16, 0]}>
          <RoundedBox args={[1.32, 0.2, 0.92]} radius={0.04} smoothness={2}>
            <meshStandardMaterial
              color={palette.lilac}
              emissive={palette.lilac}
              emissiveIntensity={palette.emissiveSoft}
              roughness={0.28}
              metalness={palette.metalness * 0.8}
            />
          </RoundedBox>
          <RoundedBox args={[1.22, 0.13, 0.84]} radius={0.02} smoothness={2} position={[0.06, 0, 0.04]}>
            <meshStandardMaterial color={palette.pearl} roughness={0.45} />
          </RoundedBox>
          {/* Bookmark ribbon tip */}
          <mesh position={[0.38, -0.04, 0.48]} rotation={[0.15, 0, 0]}>
            <boxGeometry args={[0.1, 0.28, 0.025]} />
            <meshStandardMaterial
              color={palette.pink}
              emissive={palette.pink}
              emissiveIntensity={palette.emissiveAccent * 0.7}
            />
          </mesh>
        </group>
      </group>

      {/* Graduation Cap (Mortarboard) floating above books */}
      <group position={[0, 0.34, 0.04]} rotation={[0.16, 0.42, -0.05]}>
        {/* Skull cap base */}
        <mesh position={[0, -0.18, 0]}>
          <cylinderGeometry args={[0.52, 0.44, 0.34, 28]} />
          <meshStandardMaterial
            color={palette.frame}
            roughness={0.32}
            metalness={palette.metalness}
          />
        </mesh>
        {/* Flat diamond mortarboard top */}
        <RoundedBox args={[1.48, 0.09, 1.48]} radius={0.025} smoothness={2} position={[0, 0.04, 0]}>
          <meshStandardMaterial
            color={palette.frame}
            roughness={palette.roughness}
            metalness={palette.metalness + 0.1}
          />
        </RoundedBox>
        {/* Subtle blush trim border on top edge */}
        <RoundedBox args={[1.51, 0.03, 1.51]} radius={0.015} smoothness={2} position={[0, 0.02, 0]}>
          <meshStandardMaterial
            color={palette.lilac}
            emissive={palette.lilac}
            emissiveIntensity={palette.emissiveSoft}
            roughness={0.22}
            metalness={0.6}
          />
        </RoundedBox>
        {/* Center chrome button */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.05, 16]} />
          <meshStandardMaterial
            color={palette.chrome}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>

        {/* Draped tassel cord & hanging blush tassel */}
        <Line
          points={[
            [0, 0.1, 0],
            [0.52, 0.09, 0.46],
            [0.72, 0.02, 0.64],
          ]}
          color={palette.pink}
          lineWidth={2.2}
        />
        <group ref={tasselRef} position={[0.72, 0.02, 0.64]}>
          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.42, 8]} />
            <meshStandardMaterial
              color={palette.pink}
              emissive={palette.pink}
              emissiveIntensity={palette.emissiveAccent * 0.7}
            />
          </mesh>
          <mesh position={[0, -0.44, 0]}>
            <coneGeometry args={[0.085, 0.2, 14]} />
            <meshStandardMaterial
              color={palette.pink}
              emissive={palette.pink}
              emissiveIntensity={palette.emissiveAccent * 0.8}
            />
          </mesh>
        </group>
      </group>

      {/* Small floating academic medal accent */}
      <group ref={medalRef} position={[0.88, -0.1, 0.28]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.19, 0.19, 0.06, 24]} />
          <meshStandardMaterial
            color={palette.pink}
            emissive={palette.pink}
            emissiveIntensity={palette.emissiveAccent * 0.7}
            roughness={0.2}
            metalness={0.75}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.2, 0.025, 10, 28]} />
          <meshStandardMaterial
            color={palette.chrome}
            roughness={0.16}
            metalness={0.9}
          />
        </mesh>
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. FEATURED BUILDS — Layered Code Editor & Glass Application Interfaces    */
/* -------------------------------------------------------------------------- */
function BuildsIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const backPanelRef = useRef<THREE.Group | null>(null);
  const frontPanelRef = useRef<THREE.Group | null>(null);
  const nodeRef = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (backPanelRef.current) {
      backPanelRef.current.position.y = 0.28 + Math.sin(t * 1.1) * 0.04;
    }
    if (frontPanelRef.current) {
      frontPanelRef.current.position.y = -0.3 + Math.sin(t * 1.1 + 1.4) * 0.05;
    }
    if (nodeRef.current) {
      nodeRef.current.rotation.y = t * 0.7;
      nodeRef.current.rotation.x = t * 0.4;
    }
  });

  return (
    <group scale={0.95}>
      {/* Back code editor window */}
      <group ref={backPanelRef} position={[-0.28, 0.28, -0.32]} rotation={[0.04, 0.14, 0]}>
        <RoundedBox args={[1.64, 1.08, 0.09]} radius={0.08} smoothness={3}>
          <meshStandardMaterial
            color={palette.frame}
            roughness={0.32}
            metalness={palette.metalness}
          />
        </RoundedBox>
        <RoundedBox args={[1.48, 0.82, 0.04]} radius={0.04} position={[0, -0.08, 0.04]}>
          <meshStandardMaterial color={palette.body} roughness={0.35} />
        </RoundedBox>
        {/* Header dots */}
        {[-0.6, -0.48, -0.36].map((x, idx) => (
          <mesh key={x} position={[x, 0.42, 0.055]}>
            <sphereGeometry args={[0.036, 10, 10]} />
            <meshStandardMaterial
              color={idx === 0 ? palette.pink : idx === 1 ? palette.lilac : palette.blue}
              emissive={idx === 0 ? palette.pink : idx === 1 ? palette.lilac : palette.blue}
              emissiveIntensity={palette.emissiveAccent * 0.8}
            />
          </mesh>
        ))}
        {/* Code bars */}
        {[
          { w: 0.62, y: 0.14, c: palette.blue },
          { w: 0.88, y: -0.04, c: palette.lilac },
          { w: 0.48, y: -0.22, c: palette.pink },
        ].map((line, i) => (
          <RoundedBox
            key={i}
            args={[line.w, 0.06, 0.025]}
            radius={0.02}
            position={[-0.58 + line.w / 2, line.y, 0.07]}
          >
            <meshStandardMaterial
              color={line.c}
              emissive={line.c}
              emissiveIntensity={palette.emissiveSoft + 0.1}
            />
          </RoundedBox>
        ))}
      </group>

      {/* Front translucent glass app UI window */}
      <group ref={frontPanelRef} position={[0.26, -0.3, 0.2]} rotation={[-0.04, -0.14, 0]}>
        <RoundedBox args={[1.56, 0.96, 0.08]} radius={0.08} smoothness={3}>
          <meshPhysicalMaterial
            color={palette.pearl}
            roughness={0.08}
            metalness={0.18}
            transparent
            opacity={0.78}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.6}
          />
        </RoundedBox>
        {/* Subtle UI header strip */}
        <RoundedBox args={[1.38, 0.14, 0.03]} radius={0.03} position={[0, 0.28, 0.05]}>
          <meshStandardMaterial
            color={palette.pink}
            emissive={palette.pink}
            emissiveIntensity={palette.emissiveSoft}
            roughness={0.25}
          />
        </RoundedBox>
        {/* UI card layout tiles */}
        <RoundedBox args={[0.64, 0.44, 0.03]} radius={0.04} position={[-0.36, -0.12, 0.05]}>
          <meshStandardMaterial
            color={palette.lilac}
            emissive={palette.lilac}
            emissiveIntensity={palette.emissiveSoft}
            roughness={0.28}
          />
        </RoundedBox>
        <RoundedBox args={[0.64, 0.2, 0.03]} radius={0.03} position={[0.36, 0.0, 0.05]}>
          <meshStandardMaterial
            color={palette.blue}
            emissive={palette.blue}
            emissiveIntensity={palette.emissiveSoft}
            roughness={0.28}
          />
        </RoundedBox>
        <RoundedBox args={[0.64, 0.2, 0.03]} radius={0.03} position={[0.36, -0.24, 0.05]}>
          <meshStandardMaterial color={palette.frame} roughness={0.35} metalness={0.4} />
        </RoundedBox>
      </group>

      {/* Connector lines & floating component node */}
      <Line
        points={[
          [-0.86, -0.26, -0.2],
          [-0.5, -0.45, 0.15],
        ]}
        color={palette.lineColor}
        lineWidth={1.6}
        transparent
        opacity={0.7}
      />
      <mesh ref={nodeRef} position={[0.92, 0.56, 0.04]}>
        <octahedronGeometry args={[0.19, 0]} />
        <meshStandardMaterial
          color={palette.blue}
          emissive={palette.blue}
          emissiveIntensity={palette.emissiveAccent * 0.7}
          roughness={0.18}
          metalness={0.75}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. VERIFIED CREDENTIALS — 3D Certificate Plaque + Wax Seal + Ribbons       */
/* -------------------------------------------------------------------------- */
function CredentialsIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const sealRef = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (reducedMotion || !sealRef.current) return;
    const t = state.clock.getElapsedTime();
    sealRef.current.scale.setScalar(1 + Math.sin(t * 1.6) * 0.04);
  });

  return (
    <group scale={0.96} rotation={[0.06, -0.14, 0.03]}>
      {/* Outer beveled certificate frame */}
      <RoundedBox args={[1.92, 1.38, 0.11]} radius={0.08} smoothness={3} position={[0, 0.06, -0.04]}>
        <meshStandardMaterial
          color={palette.frame}
          roughness={0.3}
          metalness={palette.metalness + 0.1}
        />
      </RoundedBox>

      {/* Pearl parchment certificate sheet */}
      <RoundedBox args={[1.72, 1.18, 0.06]} radius={0.04} smoothness={2} position={[0, 0.06, 0.02]}>
        <meshStandardMaterial
          color={palette.pearl}
          roughness={0.32}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Delicate header emblem bar */}
      <RoundedBox args={[0.72, 0.085, 0.03]} radius={0.02} position={[-0.3, 0.42, 0.06]}>
        <meshStandardMaterial
          color={palette.lilac}
          emissive={palette.lilac}
          emissiveIntensity={palette.emissiveSoft}
        />
      </RoundedBox>

      {/* Certificate text lines */}
      {[0.2, 0.04, -0.12].map((y, idx) => (
        <RoundedBox
          key={idx}
          args={[idx === 2 ? 0.62 : 1.02, 0.048, 0.025]}
          radius={0.015}
          position={[-0.66 + (idx === 2 ? 0.31 : 0.51), y, 0.06]}
        >
          <meshStandardMaterial
            color={palette.chrome}
            roughness={0.35}
            metalness={0.3}
          />
        </RoundedBox>
      ))}

      {/* Elegant Verification Wax Seal & Dangling Ribbons */}
      <group position={[0.52, -0.34, 0.1]}>
        {/* Two angled ribbon tails behind seal */}
        <mesh position={[-0.1, -0.38, -0.03]} rotation={[0, 0, 0.24]}>
          <boxGeometry args={[0.17, 0.62, 0.035]} />
          <meshStandardMaterial
            color={palette.pink}
            emissive={palette.pink}
            emissiveIntensity={palette.emissiveSoft}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0.1, -0.38, -0.03]} rotation={[0, 0, -0.24]}>
          <boxGeometry args={[0.17, 0.62, 0.035]} />
          <meshStandardMaterial
            color={palette.lilac}
            emissive={palette.lilac}
            emissiveIntensity={palette.emissiveSoft}
            roughness={0.28}
          />
        </mesh>

        <group ref={sealRef}>
          {/* Rosette seal body */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.29, 0.31, 0.09, 24]} />
            <meshStandardMaterial
              color={palette.pink}
              emissive={palette.pink}
              emissiveIntensity={palette.emissiveAccent * 0.7}
              roughness={0.2}
              metalness={0.62}
            />
          </mesh>
          {/* Chrome outer rim */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.01]}>
            <torusGeometry args={[0.29, 0.03, 12, 32]} />
            <meshStandardMaterial
              color={palette.chrome}
              roughness={0.14}
              metalness={0.92}
            />
          </mesh>
          {/* Inner pearl verification medallion */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.05]}>
            <cylinderGeometry args={[0.14, 0.14, 0.04, 18]} />
            <meshStandardMaterial
              color={palette.pearl}
              emissive={palette.lilac}
              emissiveIntensity={palette.emissiveSoft}
              roughness={0.18}
              metalness={0.5}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. STUDENTS MENTORED — Connected 3D Human Figures + Knowledge-Sharing Arcs */
/* -------------------------------------------------------------------------- */
function PersonFigure({
  position,
  scale = 1,
  headColor,
  bodyColor,
  collarColor,
}: {
  position: [number, number, number];
  scale?: number;
  headColor: string;
  bodyColor: string;
  collarColor: string;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Head sphere */}
      <mesh position={[0, 0.44, 0]}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial
          color={headColor}
          roughness={0.22}
          metalness={0.28}
        />
      </mesh>
      {/* Subtle chrome collar ring */}
      <mesh position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.14, 0.024, 10, 24]} />
        <meshStandardMaterial
          color={collarColor}
          roughness={0.18}
          metalness={0.75}
        />
      </mesh>
      {/* Stylized rounded torso */}
      <mesh position={[0, -0.14, 0]}>
        <capsuleGeometry args={[0.24, 0.34, 10, 20]} />
        <meshStandardMaterial
          color={bodyColor}
          roughness={0.28}
          metalness={0.38}
        />
      </mesh>
    </group>
  );
}

function MentorshipIllustration({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const pulseLeftRef = useRef<THREE.Mesh | null>(null);
  const pulseRightRef = useRef<THREE.Mesh | null>(null);

  const arcLeft = useMemo<[number, number, number][]>(
    () => [
      [0, 0.52, 0.16],
      [-0.44, 0.84, 0.18],
      [-0.84, 0.34, 0.05],
    ],
    []
  );
  const arcRight = useMemo<[number, number, number][]>(
    () => [
      [0, 0.52, 0.16],
      [0.44, 0.84, 0.18],
      [0.84, 0.34, 0.05],
    ],
    []
  );

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const p1 = (t * 0.5) % 1;
    const p2 = (t * 0.5 + 0.5) % 1;

    if (pulseLeftRef.current) {
      const q = p1;
      const x = (1 - q) * (1 - q) * arcLeft[0][0] + 2 * (1 - q) * q * arcLeft[1][0] + q * q * arcLeft[2][0];
      const y = (1 - q) * (1 - q) * arcLeft[0][1] + 2 * (1 - q) * q * arcLeft[1][1] + q * q * arcLeft[2][1];
      const z = (1 - q) * (1 - q) * arcLeft[0][2] + 2 * (1 - q) * q * arcLeft[1][2] + q * q * arcLeft[2][2];
      pulseLeftRef.current.position.set(x, y, z);
    }

    if (pulseRightRef.current) {
      const q = p2;
      const x = (1 - q) * (1 - q) * arcRight[0][0] + 2 * (1 - q) * q * arcRight[1][0] + q * q * arcRight[2][0];
      const y = (1 - q) * (1 - q) * arcRight[0][1] + 2 * (1 - q) * q * arcRight[1][1] + q * q * arcRight[2][1];
      const z = (1 - q) * (1 - q) * arcRight[0][2] + 2 * (1 - q) * q * arcRight[1][2] + q * q * arcRight[2][2];
      pulseRightRef.current.position.set(x, y, z);
    }
  });

  return (
    <group scale={0.95} position={[0, -0.1, 0]}>
      {/* Grounded network pedestal disc */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[1.18, 1.24, 0.08, 40]} />
        <meshStandardMaterial
          color={palette.body}
          roughness={0.35}
          metalness={0.22}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh position={[0, -0.555, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.16, 0.022, 10, 48]} />
        <meshStandardMaterial
          color={palette.lilac}
          emissive={palette.lilac}
          emissiveIntensity={palette.emissiveSoft}
          roughness={0.2}
          metalness={0.75}
        />
      </mesh>

      {/* Center Mentor Figure (slightly taller, prominent) */}
      <PersonFigure
        position={[0, 0.02, 0.14]}
        scale={1.08}
        headColor={palette.pearl}
        bodyColor={palette.frame}
        collarColor={palette.pink}
      />

      {/* Left Mentee Figure */}
      <PersonFigure
        position={[-0.84, -0.12, -0.06]}
        scale={0.84}
        headColor={palette.pearl}
        bodyColor={palette.lilac}
        collarColor={palette.chrome}
      />

      {/* Right Mentee Figure */}
      <PersonFigure
        position={[0.84, -0.12, -0.06]}
        scale={0.84}
        headColor={palette.pearl}
        bodyColor={palette.blue}
        collarColor={palette.chrome}
      />

      {/* Knowledge-sharing arc links */}
      <Line points={arcLeft} color={palette.pink} lineWidth={1.8} transparent opacity={0.78} />
      <Line points={arcRight} color={palette.lineColor} lineWidth={1.8} transparent opacity={0.78} />

      {/* Pulsing idea particles flowing along mentorship arcs */}
      <mesh ref={pulseLeftRef} position={arcLeft[0]}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={palette.pink}
          emissiveIntensity={1.05}
        />
      </mesh>
      <mesh ref={pulseRightRef} position={arcRight[0]}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={palette.blue}
          emissiveIntensity={1.05}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Unified animated rig matching SkillIllustrations.tsx motion & perspective  */
/* -------------------------------------------------------------------------- */
export function AchievementIllustration({
  kind,
  theme,
  reducedMotion,
  hovered,
  pointerRef,
}: AchievementIllustrationProps) {
  const rigRef = useRef<THREE.Group | null>(null);
  const palette = useMemo(() => getThemePalette(theme), [theme]);

  useFrame((state) => {
    if (!rigRef.current) return;
    const t = state.clock.getElapsedTime();

    if (reducedMotion) {
      rigRef.current.position.y = 0;
      rigRef.current.rotation.set(0.08, -0.1, 0);
      rigRef.current.scale.setScalar(hovered ? 1.04 : 1);
      return;
    }

    const baseRotY = Math.sin(t * 0.6) * 0.22;
    const baseRotX = Math.cos(t * 0.48) * 0.07 + 0.07;
    const mx = pointerRef.current.x;
    const my = pointerRef.current.y;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      baseRotY + mx * 0.36,
      0.08
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      baseRotX - my * 0.24,
      0.08
    );
    rigRef.current.position.y = THREE.MathUtils.lerp(
      rigRef.current.position.y,
      Math.sin(t * 1.1) * 0.055 + (hovered ? 0.05 : 0),
      0.08
    );
    const targetScale = hovered ? 1.07 : 1;
    rigRef.current.scale.setScalar(
      THREE.MathUtils.lerp(rigRef.current.scale.x, targetScale, 0.1)
    );
  });

  return (
    <group ref={rigRef}>
      {kind === "academic" && (
        <AcademicIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
      {kind === "builds" && (
        <BuildsIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
      {kind === "credentials" && (
        <CredentialsIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
      {kind === "mentorship" && (
        <MentorshipIllustration palette={palette} reducedMotion={reducedMotion} />
      )}
    </group>
  );
}
