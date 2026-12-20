"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface HeroDeveloperStudioProps {
  isMobile: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  inView: boolean;
}

interface StudioPalette {
  isDark: boolean;
  floorTop: string;
  floorSkirt: string;
  wallMain: string;
  wallTrim: string;
  rug: string;
  rugRim: string;
  deskTop: string;
  deskEdge: string;
  metal: string;
  chairVelvet: string;
  chairFrame: string;
  laptopBody: string;
  sweater: string;
  collar: string;
  trousers: string;
  shoes: string;
  hair: string;
  skin: string;
  glasses: string;
  lampBody: string;
  lampGlow: string;
  mug: string;
  leaf: string;
  pot: string;
  bookA: string;
  bookB: string;
  bookC: string;
  keyLight: string;
  fillLight: string;
  rimLight: string;
  ambient: number;
}

const DARK_PALETTE: StudioPalette = {
  isDark: true,
  floorTop: "#241b2f",
  floorSkirt: "#191222",
  wallMain: "#2b2136",
  wallTrim: "#3f304f",
  rug: "#3a2b4a",
  rugRim: "#b992b2",
  deskTop: "#3c3048",
  deskEdge: "#564366",
  metal: "#c9a8b8",
  chairVelvet: "#b57a9c",
  chairFrame: "#2b2336",
  laptopBody: "#2d2638",
  sweater: "#ebe1f0",
  collar: "#fff8fa",
  trousers: "#272338",
  shoes: "#f2e8f0",
  hair: "#241921",
  skin: "#e5bea6",
  glasses: "#d9b7c8",
  lampBody: "#4a3b58",
  lampGlow: "#ffd8b5",
  mug: "#f6dce7",
  leaf: "#7da89c",
  pot: "#e9ddfb",
  bookA: "#c98baf",
  bookB: "#9b8bc4",
  bookC: "#7ea8c7",
  keyLight: "#f5e8ff",
  fillLight: "#8ec5f0",
  rimLight: "#d99ac0",
  ambient: 0.72,
};

const LIGHT_PALETTE: StudioPalette = {
  isDark: false,
  floorTop: "#f5eef3",
  floorSkirt: "#e4d8e8",
  wallMain: "#eee7f5",
  wallTrim: "#dccfe8",
  rug: "#f6dce7",
  rugRim: "#b9a4e8",
  deskTop: "#fffaf7",
  deskEdge: "#dfd3d8",
  metal: "#b69da8",
  chairVelvet: "#dca8be",
  chairFrame: "#4b415a",
  laptopBody: "#d8d3e2",
  sweater: "#c7bae8",
  collar: "#fff8fa",
  trousers: "#38324a",
  shoes: "#fff8fa",
  hair: "#2a1c22",
  skin: "#e6bfa7",
  glasses: "#8d6d82",
  lampBody: "#cfc3de",
  lampGlow: "#ffe2bf",
  mug: "#d8e9fa",
  leaf: "#78a396",
  pot: "#fff8fa",
  bookA: "#e6b8cc",
  bookB: "#b9a4e8",
  bookC: "#9ec4e6",
  keyLight: "#fff8fb",
  fillLight: "#c8e1fa",
  rimLight: "#e3b8d0",
  ambient: 0.88,
};

function useActiveThemePalette(): StudioPalette {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const sync = () => {
      const attr = document.documentElement.getAttribute("data-theme");
      setIsDark(attr !== "light");
    };
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return isDark ? DARK_PALETTE : LIGHT_PALETTE;
}

/**
 * Natural non-robotic typing cadence:
 * Alternating bursts of keystrokes with brief reading/thinking pauses.
 * Returns { active: 0..1, leftPulse: 0..1, rightPulse: 0..1, headDrift }.
 */
function sampleTypingRhythm(t: number) {
  // 8.4s macro cycle with 2 typing bursts and 2 short thinking pauses
  const cycle = t % 8.4;
  let active = 0;
  if (cycle < 3.1) {
    active = smoothEnvelope(cycle, 0, 3.1, 0.25);
  } else if (cycle >= 4.2 && cycle < 6.9) {
    active = smoothEnvelope(cycle, 4.2, 6.9, 0.25);
  }

  // Varying burst speed so hands don't look metronomic
  const freqL = 8.5 + Math.sin(t * 0.9) * 1.4;
  const freqR = 9.3 + Math.cos(t * 0.75) * 1.5;

  const leftA = active * Math.max(0, Math.sin(t * freqL));
  const leftB = active * Math.max(0, Math.sin(t * freqL + Math.PI * 0.85));
  const rightA = active * Math.max(0, Math.sin(t * freqR + 0.9));
  const rightB = active * Math.max(0, Math.sin(t * freqR + Math.PI * 0.9 + 0.9));

  // Subtle horizontal wrist scan across keyboard rows
  const leftX = Math.sin(t * 2.1) * 0.024 * active;
  const rightX = Math.cos(t * 1.85 + 0.7) * 0.024 * active;
  const leftZ = Math.cos(t * 1.5) * 0.014 * active;
  const rightZ = Math.sin(t * 1.65) * 0.014 * active;

  // Reading/thinking state gently looks slightly right toward analytics pane
  const lookAnalytics = cycle >= 3.1 && cycle < 4.2 ? 1 : 0;

  return { active, leftA, leftB, rightA, rightB, leftX, rightX, leftZ, rightZ, lookAnalytics };
}

function smoothEnvelope(x: number, start: number, end: number, fade: number) {
  if (x <= start || x >= end) return 0;
  if (x < start + fade) return (x - start) / fade;
  if (x > end - fade) return (end - x) / fade;
  return 1;
}

/**
 * Procedural animated CanvasTexture representing a clean mini IDE + analytics split view:
 * Java / REST API / SQL code lines on left, subtly animating bar chart on right.
 */
function useLaptopScreenTexture(reducedMotion: boolean) {
  const { canvas, texture } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 320;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { canvas: c, texture: tex };
  }, []);

  const drawFrame = useMemo(() => {
    return (t: number) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Deep plum editor background
      ctx.fillStyle = "#191326";
      ctx.fillRect(0, 0, 512, 320);

      // Top window chrome bar
      ctx.fillStyle = "#241b35";
      ctx.fillRect(0, 0, 512, 28);
      const dots = ["#e88cb3", "#e9c698", "#8ecae6"];
      dots.forEach((col, idx) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(18 + idx * 14, 14, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = "#c8bdd4";
      ctx.font = "600 11px monospace";
      ctx.fillText("PortfolioService.java  ·  insights.sql", 68, 18);

      // Left pane: code editor
      ctx.fillStyle = "#1f172e";
      ctx.fillRect(12, 38, 294, 240);

      const codeLines: { text: string; color: string; indent: number }[] = [
        { text: "public class Analyzer {", color: "#d8b4fe", indent: 0 },
        { text: "List<Metric> run(Dataset d) {", color: "#93c5fd", indent: 1 },
        { text: "var clean = cleanNulls(d);", color: "#e8dceb", indent: 2 },
        { text: "return segment(clean);", color: "#f9a8d4", indent: 2 },
        { text: "}", color: "#93c5fd", indent: 1 },
        { text: "}", color: "#d8b4fe", indent: 0 },
        { text: "", color: "#e8dceb", indent: 0 },
        { text: "-- Customer SQL Query", color: "#8f83a3", indent: 0 },
        { text: "SELECT category, AVG(rating)", color: "#7dd3fc", indent: 0 },
        { text: "FROM shopping_behavior", color: "#f9a8d4", indent: 0 },
        { text: "GROUP BY category;", color: "#c4b5fd", indent: 0 },
        { text: "GET /api/listings/filter", color: "#a5f3fc", indent: 0 },
      ];

      // Subtle typing progression inside Java/SQL pane
      const visibleProgress = reducedMotion ? 1 : 0.72 + ((Math.sin(t * 0.4) + 1) * 0.14);
      const activeLine = Math.floor((t * 1.4) % codeLines.length);

      ctx.font = "12px monospace";
      codeLines.forEach((line, idx) => {
        const y = 62 + idx * 18;
        if (idx === activeLine && !reducedMotion) {
          ctx.fillStyle = "rgba(201, 139, 175, 0.14)";
          ctx.fillRect(16, y - 12, 286, 17);
        }
        ctx.fillStyle = "#5d5070";
        ctx.fillText(String(idx + 1).padStart(2, " "), 20, y);

        if (line.text) {
          ctx.fillStyle = line.color;
          const x = 44 + line.indent * 14;
          const chars =
            idx === codeLines.length - 1
              ? Math.max(4, Math.floor(line.text.length * visibleProgress))
              : line.text.length;
          ctx.fillText(line.text.slice(0, chars), x, y);
        }
      });

      // Blinking caret
      if (!reducedMotion && Math.sin(t * 6.2) > 0) {
        const cy = 62 + activeLine * 18;
        ctx.fillStyle = "#f9a8d4";
        ctx.fillRect(262, cy - 10, 6, 13);
      }

      // Right pane: Mini Analytics Dashboard card
      ctx.fillStyle = "#211932";
      ctx.fillRect(318, 38, 182, 240);

      ctx.fillStyle = "#e8dceb";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText("KPI Overview", 332, 58);

      // Tiny KPI pills
      ctx.fillStyle = "#2c2242";
      ctx.fillRect(330, 68, 74, 34);
      ctx.fillRect(412, 68, 74, 34);
      ctx.fillStyle = "#f9a8d4";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText("3.9K", 342, 87);
      ctx.fillStyle = "#93c5fd";
      ctx.fillText("$59.7", 422, 87);
      ctx.fillStyle = "#b8adc4";
      ctx.font = "8px sans-serif";
      ctx.fillText("CUSTOMERS", 340, 97);
      ctx.fillText("AVG ORDER", 422, 97);

      // Animated mini bar chart
      const bars = [0.76, 0.58, 0.92, 0.48, 0.68];
      const barColors = ["#c98baf", "#b9a4e8", "#78b7e8", "#e6b8cc", "#9ec4e6"];
      bars.forEach((base, idx) => {
        const wobble = reducedMotion ? 0 : Math.sin(t * 1.4 + idx * 1.1) * 0.08;
        const h = Math.max(18, (base + wobble) * 86);
        const bx = 336 + idx * 30;
        const by = 212 - h;
        ctx.fillStyle = barColors[idx];
        ctx.fillRect(bx, by, 18, h);
      });

      // Baseline + subtle line spark
      ctx.strokeStyle = "rgba(232, 220, 235, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(330, 213);
      ctx.lineTo(486, 213);
      ctx.stroke();

      ctx.strokeStyle = "#f9a8d4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const lx = 334 + i * 30;
        const ly = 250 - (Math.sin(t * 0.9 + i * 0.9) * 8 + 14) - (i % 2 === 0 ? 4 : -2);
        if (i === 0) ctx.moveTo(lx, ly);
        else ctx.lineTo(lx, ly);
      }
      ctx.stroke();

      // Bottom status bar
      ctx.fillStyle = "#261c38";
      ctx.fillRect(0, 290, 512, 30);
      const tags = ["Java", "SQL", "Power BI", "React", "AI/ML"];
      tags.forEach((tag, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? "rgba(201,139,175,0.28)" : "rgba(185,164,232,0.28)";
        ctx.fillRect(14 + idx * 64, 297, 56, 16);
        ctx.fillStyle = "#f5edf8";
        ctx.font = "9px monospace";
        ctx.fillText(tag, 21 + idx * 64, 308);
      });

      texture.needsUpdate = true;
    };
  }, [canvas, texture, reducedMotion]);

  useEffect(() => {
    drawFrame(0);
    return () => {
      texture.dispose();
    };
  }, [drawFrame, texture]);

  return { texture, drawFrame };
}

function AmbientParticles({
  count,
  isDark,
  reducedMotion,
}: {
  count: number;
  isDark: boolean;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Points | null>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const seed = (i + 1) * 19.37;
      const r1 = (Math.sin(seed) * 43758.5453) % 1;
      const r2 = (Math.sin(seed * 1.71) * 43758.5453) % 1;
      const r3 = (Math.sin(seed * 2.43) * 43758.5453) % 1;
      pos[i * 3] = (Math.abs(r1) - 0.5) * 4.2;
      pos[i * 3 + 1] = 0.4 + Math.abs(r2) * 2.1;
      pos[i * 3 + 2] = (Math.abs(r3) - 0.5) * 3.2;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = Math.sin(t * 0.12) * 0.08;
    ref.current.position.y = Math.sin(t * 0.35) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        color={isDark ? "#e9ddfb" : "#b5658e"}
        transparent
        opacity={isDark ? 0.55 : 0.32}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

/** Subtle rising steam rings above the coffee mug */
function MugSteam({ reducedMotion, isDark }: { reducedMotion: boolean; isDark: boolean }) {
  const s1Ref = useRef<THREE.Mesh | null>(null);
  const s2Ref = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    [s1Ref.current, s2Ref.current].forEach((mesh, idx) => {
      if (!mesh) return;
      const p = ((t * 0.45 + idx * 0.5) % 1);
      mesh.position.y = 0.13 + p * 0.22;
      mesh.position.x = Math.sin(t * 2 + idx * 2.1) * 0.014;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(p * Math.PI) * (isDark ? 0.34 : 0.26);
      mesh.scale.setScalar(0.7 + p * 0.65);
    });
  });

  return (
    <group>
      <mesh ref={s1Ref} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.14, 0]}>
        <torusGeometry args={[0.025, 0.005, 8, 18]} />
        <meshBasicMaterial color="#fff8fa" transparent opacity={0.25} depthWrite={false} />
      </mesh>
      <mesh ref={s2Ref} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.22, 0]}>
        <torusGeometry args={[0.02, 0.004, 8, 18]} />
        <meshBasicMaterial color="#e9ddfb" transparent opacity={0.2} depthWrite={false} />
      </mesh>
    </group>
  );
}

function MiniatureDeveloperStudioScene({
  isMobile,
  isLowPower,
  reducedMotion,
  mouseRef,
  scrollRef,
  palette,
}: {
  isMobile: boolean;
  isLowPower: boolean;
  reducedMotion: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
  palette: StudioPalette;
}) {
  const { camera } = useThree();
  const rootFloatRef = useRef<THREE.Group | null>(null);
  const chairSwivelRef = useRef<THREE.Group | null>(null);
  const torsoRef = useRef<THREE.Group | null>(null);
  const headRef = useRef<THREE.Group | null>(null);
  const hairBackRef = useRef<THREE.Mesh | null>(null);

  // Articulated arm & hand pivots
  const leftShoulderRef = useRef<THREE.Group | null>(null);
  const leftForearmRef = useRef<THREE.Group | null>(null);
  const leftHandRef = useRef<THREE.Group | null>(null);
  const leftFingersARef = useRef<THREE.Mesh | null>(null);
  const leftFingersBRef = useRef<THREE.Mesh | null>(null);

  const rightShoulderRef = useRef<THREE.Group | null>(null);
  const rightForearmRef = useRef<THREE.Group | null>(null);
  const rightHandRef = useRef<THREE.Group | null>(null);
  const rightFingersARef = useRef<THREE.Mesh | null>(null);
  const rightFingersBRef = useRef<THREE.Mesh | null>(null);

  const lampLightRef = useRef<THREE.PointLight | null>(null);
  const lastScreenUpdateRef = useRef(0);

  const { texture: screenTexture, drawFrame: drawScreen } =
    useLaptopScreenTexture(reducedMotion);

  const xOffset = isMobile ? 0 : 1.72;
  const baseScale = isMobile ? 0.78 : 0.98;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    // Gentle camera parallax — stable isometric three-quarter framing (no spinning!)
    const camTargetX = 3.05 + mx * 0.24;
    const camTargetY = 2.12 - my * 0.14 + s * 0.18;
    const camTargetZ = 2.65 + s * 0.25;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, 0.045);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camTargetY, 0.045);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camTargetZ, 0.045);
    camera.lookAt(xOffset * 0.36, isMobile ? 0.72 : 0.68, -0.05);

    if (reducedMotion) return;

    // Ultra-subtle studio float (never spins whole diorama)
    if (rootFloatRef.current) {
      rootFloatRef.current.position.y =
        (isMobile ? 0.08 : -0.14) + Math.sin(t * 0.75) * 0.032;
      rootFloatRef.current.rotation.y =
        -0.14 + Math.sin(t * 0.32) * 0.018 + mx * 0.04;
    }

    const rhythm = sampleTypingRhythm(t);

    // Gentle realistic chair swivel (restrained ±5.5°, grounded on rug)
    if (chairSwivelRef.current) {
      const swivelTarget =
        Math.sin(t * 0.48) * 0.068 +
        (rhythm.lookAnalytics ? -0.055 : 0) +
        Math.sin(t * 0.23) * 0.025;
      chairSwivelRef.current.rotation.y = THREE.MathUtils.lerp(
        chairSwivelRef.current.rotation.y,
        swivelTarget,
        0.06
      );
    }

    // Upper-body breathing + slight leaning toward laptop while actively typing
    if (torsoRef.current) {
      const breathe = Math.sin(t * 1.9) * 0.014;
      const lean = -0.12 - rhythm.active * 0.055 + breathe * 0.6;
      torsoRef.current.rotation.x = THREE.MathUtils.lerp(
        torsoRef.current.rotation.x,
        lean,
        0.08
      );
      torsoRef.current.rotation.z = Math.sin(t * 0.55) * 0.018;
      torsoRef.current.scale.y = 1 + breathe * 0.65;
    }

    // Natural head gaze toward laptop screen with subtle tilts & code/chart glances
    if (headRef.current) {
      const targetPitch = 0.22 + (rhythm.active ? 0.06 : -0.02) + Math.sin(t * 0.85) * 0.025;
      const targetYaw =
        (rhythm.lookAnalytics ? -0.18 : 0.06) + Math.sin(t * 0.58) * 0.055;
      const targetRoll = Math.sin(t * 0.72) * 0.032 + (rhythm.lookAnalytics ? -0.04 : 0);

      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetPitch, 0.08);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetYaw, 0.07);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, targetRoll, 0.07);
    }

    if (hairBackRef.current) {
      hairBackRef.current.rotation.x = 0.14 + Math.sin(t * 1.2) * 0.02;
    }

    // Articulated Left Arm + Wrist + Alternating Typing Fingers (anchored over left keyboard half)
    if (leftShoulderRef.current && leftForearmRef.current && leftHandRef.current) {
      leftShoulderRef.current.rotation.x = -0.58 - rhythm.active * 0.04 + Math.sin(t * 1.9) * 0.012;
      leftShoulderRef.current.rotation.z = -0.16;
      leftShoulderRef.current.rotation.y = -0.12 + rhythm.leftX * 0.8;

      leftForearmRef.current.rotation.x = -0.96 + (rhythm.leftA - rhythm.leftB) * 0.035;
      leftForearmRef.current.rotation.z = 0.18;

      leftHandRef.current.position.set(rhythm.leftX * 0.5, 0, -0.26 + rhythm.leftZ * 0.5);
      leftHandRef.current.rotation.x = 0.08 + rhythm.leftA * 0.12;
    }
    if (leftFingersARef.current && leftFingersBRef.current) {
      leftFingersARef.current.rotation.x = -0.18 + rhythm.leftA * 0.34;
      leftFingersBRef.current.rotation.x = -0.18 + rhythm.leftB * 0.34;
    }

    // Articulated Right Arm + Wrist + Alternating Typing Fingers (anchored over right keyboard half)
    if (rightShoulderRef.current && rightForearmRef.current && rightHandRef.current) {
      rightShoulderRef.current.rotation.x = -0.58 - rhythm.active * 0.04 + Math.sin(t * 1.9 + 0.5) * 0.012;
      rightShoulderRef.current.rotation.z = 0.16;
      rightShoulderRef.current.rotation.y = 0.12 + rhythm.rightX * 0.8;

      rightForearmRef.current.rotation.x = -0.96 + (rhythm.rightB - rhythm.rightA) * 0.035;
      rightForearmRef.current.rotation.z = -0.18;

      rightHandRef.current.position.set(rhythm.rightX * 0.5, 0, -0.26 + rhythm.rightZ * 0.5);
      rightHandRef.current.rotation.x = 0.08 + rhythm.rightA * 0.12;
    }
    if (rightFingersARef.current && rightFingersBRef.current) {
      rightFingersARef.current.rotation.x = -0.18 + rhythm.rightA * 0.34;
      rightFingersBRef.current.rotation.x = -0.18 + rhythm.rightB * 0.34;
    }

    // Gentle living desk lamp warmth pulse
    if (lampLightRef.current) {
      lampLightRef.current.intensity = 1.65 + Math.sin(t * 1.4) * 0.14;
    }

    // Refresh laptop code + analytics screen texture smoothly (~10 fps for crisp low CPU cost)
    if (t - lastScreenUpdateRef.current > 0.1) {
      lastScreenUpdateRef.current = t;
      drawScreen(t);
    }
  });

  return (
    <>
      <ambientLight intensity={palette.ambient} color="#fff6fa" />
      <directionalLight
        position={[4.5, 6.2, 4.0]}
        intensity={palette.isDark ? 1.55 : 1.75}
        color={palette.keyLight}
        castShadow={!isLowPower}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-4.2, 3.2, -1.8]}
        intensity={palette.isDark ? 0.85 : 0.72}
        color={palette.fillLight}
      />
      <directionalLight
        position={[2.0, 2.4, -4.0]}
        intensity={palette.isDark ? 0.95 : 0.6}
        color={palette.rimLight}
      />

      <group
        ref={rootFloatRef}
        position={[xOffset, isMobile ? 0.08 : -0.14, 0]}
        scale={baseScale}
        rotation={[0, -0.14, 0]}
      >
        {/* ========== DIORAMA FLOOR & L-CORNER STUDIO WALLS ========== */}
        <group>
          {/* Main bevelled floor slab — top surface strictly at y = 0 */}
          <RoundedBox args={[3.45, 0.16, 2.78]} radius={0.07} smoothness={3} position={[0, -0.08, 0]} receiveShadow>
            <meshStandardMaterial color={palette.floorTop} roughness={0.78} metalness={0.05} />
          </RoundedBox>
          <RoundedBox args={[3.56, 0.07, 2.88]} radius={0.04} smoothness={2} position={[0, -0.19, 0]}>
            <meshStandardMaterial color={palette.floorSkirt} roughness={0.85} metalness={0.08} />
          </RoundedBox>

          {/* Soft circular studio rug grounded on y = 0.008 */}
          <mesh position={[0, 0.008, 0.18]} receiveShadow>
            <cylinderGeometry args={[1.02, 1.04, 0.016, 48]} />
            <meshStandardMaterial color={palette.rug} roughness={0.94} />
          </mesh>
          <mesh position={[0, 0.012, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.98, 0.012, 10, 64]} />
            <meshStandardMaterial color={palette.rugRim} roughness={0.8} />
          </mesh>

          {/* Rear architectural wall (z = -1.26) — frames desk behind */}
          <RoundedBox args={[3.42, 2.28, 0.14]} radius={0.04} smoothness={2} position={[0, 1.06, -1.26]} receiveShadow>
            <meshStandardMaterial color={palette.wallMain} roughness={0.84} />
          </RoundedBox>
          {/* Left return wall (x = -1.64) — never occludes camera */}
          <RoundedBox args={[0.14, 2.28, 2.72]} radius={0.04} smoothness={2} position={[-1.64, 1.06, 0.03]} receiveShadow>
            <meshStandardMaterial color={palette.wallMain} roughness={0.84} />
          </RoundedBox>

          {/* Baseboard trim */}
          <mesh position={[0, 0.06, -1.18]}>
            <boxGeometry args={[3.28, 0.12, 0.03]} />
            <meshStandardMaterial color={palette.wallTrim} roughness={0.7} />
          </mesh>
          <mesh position={[-1.56, 0.06, 0.03]}>
            <boxGeometry args={[0.03, 0.12, 2.58]} />
            <meshStandardMaterial color={palette.wallTrim} roughness={0.7} />
          </mesh>

          {/* Floating rear wall shelf with minimal books & decor */}
          <group position={[-0.25, 1.66, -1.07]}>
            <RoundedBox args={[1.42, 0.045, 0.24]} radius={0.015} smoothness={2} castShadow receiveShadow>
              <meshStandardMaterial color={palette.deskTop} roughness={0.55} />
            </RoundedBox>
            {/* Shelf books */}
            <mesh position={[-0.45, 0.13, 0]} castShadow>
              <boxGeometry args={[0.06, 0.22, 0.16]} />
              <meshStandardMaterial color={palette.bookA} roughness={0.68} />
            </mesh>
            <mesh position={[-0.37, 0.15, 0]} castShadow>
              <boxGeometry args={[0.065, 0.26, 0.16]} />
              <meshStandardMaterial color={palette.bookB} roughness={0.68} />
            </mesh>
            <mesh position={[-0.28, 0.12, 0.01]} rotation={[0, 0, -0.18]} castShadow>
              <boxGeometry args={[0.055, 0.21, 0.15]} />
              <meshStandardMaterial color={palette.bookC} roughness={0.68} />
            </mesh>
            {/* Mini shelf framed art */}
            <group position={[0.2, 0.2, -0.05]}>
              <mesh castShadow>
                <boxGeometry args={[0.28, 0.34, 0.025]} />
                <meshStandardMaterial color={palette.metal} roughness={0.35} metalness={0.55} />
              </mesh>
              <mesh position={[0, 0, 0.015]}>
                <planeGeometry args={[0.22, 0.28]} />
                <meshStandardMaterial color="#fff8fa" roughness={0.85} />
              </mesh>
              <mesh position={[-0.03, -0.02, 0.018]}>
                <circleGeometry args={[0.055, 24]} />
                <meshStandardMaterial color={palette.bookA} roughness={0.7} />
              </mesh>
              <mesh position={[0.035, 0.04, 0.019]}>
                <circleGeometry args={[0.042, 24]} />
                <meshStandardMaterial color={palette.bookB} roughness={0.7} />
              </mesh>
            </group>
            {/* Mini trailing shelf plant */}
            <group position={[0.56, 0.08, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.06, 0.048, 0.11, 18]} />
                <meshStandardMaterial color={palette.pot} roughness={0.45} />
              </mesh>
              {[
                [0, 0.09, 0, 0.05],
                [-0.04, 0.075, 0.03, 0.04],
                [0.045, 0.07, 0.025, 0.038],
              ].map(([lx, ly, lz, r], i) => (
                <mesh key={i} position={[lx, ly, lz]} castShadow>
                  <sphereGeometry args={[r, 12, 12]} />
                  <meshStandardMaterial color={palette.leaf} roughness={0.72} />
                </mesh>
              ))}
            </group>
          </group>

          {/* Subtle minimalist left-wall framed poster */}
          <group position={[-1.56, 1.32, -0.18]} rotation={[0, Math.PI / 2, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.72, 0.88, 0.035]} />
              <meshStandardMaterial color={palette.metal} roughness={0.35} metalness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <planeGeometry args={[0.62, 0.78]} />
              <meshStandardMaterial color={palette.isDark ? "#23192f" : "#fff8fa"} roughness={0.9} />
            </mesh>
            {/* Abstract editorial arch motif */}
            <mesh position={[0, -0.06, 0.022]}>
              <circleGeometry args={[0.19, 32]} />
              <meshStandardMaterial color={palette.bookA} roughness={0.7} />
            </mesh>
            <mesh position={[0.09, 0.12, 0.024]}>
              <circleGeometry args={[0.11, 24]} />
              <meshStandardMaterial color={palette.bookB} roughness={0.7} />
            </mesh>
          </group>
        </group>

        {/* ========== MODERN SCULPTED DESK (top surface at y = 0.86) ========== */}
        <group position={[0, 0, -0.45]}>
          <RoundedBox args={[2.22, 0.07, 0.96]} radius={0.028} smoothness={3} position={[0, 0.825, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={palette.deskTop} roughness={0.42} metalness={0.06} />
          </RoundedBox>
          <mesh position={[0, 0.788, 0]}>
            <boxGeometry args={[2.14, 0.014, 0.88]} />
            <meshStandardMaterial color={palette.deskEdge} roughness={0.55} />
          </mesh>

          {/* Four tapered legs grounded strictly from y=0 to y=0.79 */}
          {[
            [-0.98, 0.395, -0.36, 0.04, 0.04],
            [0.98, 0.395, -0.36, -0.04, 0.04],
            [-0.98, 0.395, 0.36, 0.04, -0.04],
            [0.98, 0.395, 0.36, -0.04, -0.04],
          ].map(([lx, ly, lz, rz, rx], i) => (
            <mesh key={i} position={[lx, ly, lz]} rotation={[rx, 0, rz]} castShadow>
              <cylinderGeometry args={[0.028, 0.02, 0.8, 12]} />
              <meshStandardMaterial color={palette.metal} roughness={0.32} metalness={0.62} />
            </mesh>
          ))}

          {/* Slim left under-desk drawer */}
          <group position={[-0.68, 0.71, 0.02]}>
            <RoundedBox args={[0.62, 0.13, 0.76]} radius={0.02} smoothness={2} castShadow>
              <meshStandardMaterial color={palette.wallTrim} roughness={0.58} />
            </RoundedBox>
            <mesh position={[0, 0, 0.39]} rotation={[0, 0, Math.PI / 2]}>
              <capsuleGeometry args={[0.009, 0.14, 6, 12]} />
              <meshStandardMaterial color={palette.metal} roughness={0.28} metalness={0.75} />
            </mesh>
          </group>

          {/* Desk mat */}
          <RoundedBox args={[1.05, 0.01, 0.62]} radius={0.005} smoothness={1} position={[0, 0.865, 0.1]} receiveShadow>
            <meshStandardMaterial color={palette.rug} roughness={0.92} />
          </RoundedBox>

          {/* ========== OPEN LAPTOP (seated on desk mat y = 0.87) ========== */}
          <group position={[0, 0.87, 0.12]}>
            {/* Laptop base deck */}
            <RoundedBox args={[0.76, 0.024, 0.52]} radius={0.012} smoothness={2} position={[0, 0.012, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={palette.laptopBody} roughness={0.32} metalness={0.48} />
            </RoundedBox>
            {/* Dark keyboard recess */}
            <mesh position={[0, 0.025, -0.02]}>
              <boxGeometry args={[0.62, 0.005, 0.25]} />
              <meshStandardMaterial color="#1f1929" roughness={0.65} />
            </mesh>
            {/* Minimal trackpad */}
            <mesh position={[0, 0.025, 0.165]}>
              <boxGeometry args={[0.2, 0.004, 0.11]} />
              <meshStandardMaterial color={palette.isDark ? "#382f46" : "#c8c2d4"} roughness={0.35} metalness={0.3} />
            </mesh>
            {/* Tiny sculpted key rows */}
            {[-0.10, -0.055, -0.01, 0.035].map((kz, ri) => (
              <mesh key={ri} position={[0, 0.029, kz]}>
                <boxGeometry args={[0.56, 0.006, 0.03]} />
                <meshStandardMaterial color={palette.isDark ? "#433856" : "#f2eef7"} roughness={0.5} />
              </mesh>
            ))}

            {/* Hinged laptop screen lid tilted open toward the girl (+Z) */}
            <group position={[0, 0.026, -0.255]} rotation={[-0.3, 0, 0]}>
              <RoundedBox args={[0.76, 0.49, 0.022]} radius={0.012} smoothness={2} position={[0, 0.245, 0]} castShadow>
                <meshStandardMaterial color={palette.laptopBody} roughness={0.3} metalness={0.52} />
              </RoundedBox>
              {/* Screen bezel + live animated CanvasTexture display */}
              <mesh position={[0, 0.248, 0.013]}>
                <planeGeometry args={[0.7, 0.43]} />
                <meshBasicMaterial map={screenTexture} toneMapped={false} />
              </mesh>
              {/* Soft subtle screen glow bathing hands & face */}
              <pointLight
                position={[0, 0.22, 0.35]}
                intensity={palette.isDark ? 0.95 : 0.4}
                distance={2.2}
                color="#b8d4ff"
              />
            </group>
          </group>

          {/* ========== MINIMALIST DESK LAMP (left rear) ========== */}
          <group position={[-0.78, 0.86, -0.14]} rotation={[0, 0.55, 0]}>
            <mesh position={[0, 0.02, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.145, 0.04, 24]} />
              <meshStandardMaterial color={palette.lampBody} roughness={0.4} metalness={0.3} />
            </mesh>
            <mesh position={[0, 0.22, -0.02]} rotation={[-0.14, 0, 0]} castShadow>
              <cylinderGeometry args={[0.016, 0.018, 0.42, 12]} />
              <meshStandardMaterial color={palette.metal} roughness={0.28} metalness={0.75} />
            </mesh>
            <mesh position={[0, 0.44, 0.05]} rotation={[0.52, 0, 0]} castShadow>
              <cylinderGeometry args={[0.014, 0.016, 0.28, 12]} />
              <meshStandardMaterial color={palette.metal} roughness={0.28} metalness={0.75} />
            </mesh>
            {/* Dome shade */}
            <group position={[0, 0.49, 0.19]} rotation={[0.52, 0, 0]}>
              <mesh castShadow>
                <coneGeometry args={[0.13, 0.14, 24, 1, false]} />
                <meshStandardMaterial color={palette.lampBody} roughness={0.38} metalness={0.25} />
              </mesh>
              <mesh position={[0, -0.068, 0]}>
                <sphereGeometry args={[0.048, 16, 16]} />
                <meshStandardMaterial
                  color="#fff5e6"
                  emissive={palette.lampGlow}
                  emissiveIntensity={palette.isDark ? 1.8 : 1.1}
                />
              </mesh>
              <pointLight
                ref={lampLightRef}
                position={[0, -0.18, 0]}
                intensity={palette.isDark ? 1.65 : 0.85}
                distance={3.0}
                color={palette.lampGlow}
              />
            </group>
          </group>

          {/* ========== COFFEE MUG + SUBTLE STEAM (right) ========== */}
          <group position={[0.64, 0.86, 0.16]}>
            <mesh position={[0, 0.06, 0]} castShadow>
              <cylinderGeometry args={[0.058, 0.052, 0.12, 24]} />
              <meshStandardMaterial color={palette.mug} roughness={0.28} metalness={0.08} />
            </mesh>
            <mesh position={[0.062, 0.062, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.03, 0.009, 10, 20, Math.PI]} />
              <meshStandardMaterial color={palette.mug} roughness={0.28} />
            </mesh>
            <mesh position={[0, 0.112, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.05, 20]} />
              <meshStandardMaterial color="#3c261c" roughness={0.25} />
            </mesh>
            <MugSteam reducedMotion={reducedMotion} isDark={palette.isDark} />
          </group>

          {/* ========== NOTEBOOK & PEN (right rear) ========== */}
          <group position={[0.66, 0.86, -0.18]} rotation={[0, -0.26, 0]}>
            <mesh position={[0, 0.012, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.34, 0.024, 0.24]} />
              <meshStandardMaterial color={palette.bookA} roughness={0.62} />
            </mesh>
            <mesh position={[0, 0.026, 0]}>
              <boxGeometry args={[0.31, 0.006, 0.21]} />
              <meshStandardMaterial color="#fffaf5" roughness={0.85} />
            </mesh>
            <mesh position={[0.04, 0.036, 0.02]} rotation={[0, 0.22, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.007, 0.006, 0.18, 8]} />
              <meshStandardMaterial color={palette.metal} roughness={0.25} metalness={0.75} />
            </mesh>
          </group>

          {/* ========== POTTED DESK PLANT (far right corner) ========== */}
          <group position={[0.92, 0.86, -0.26]}>
            <mesh position={[0, 0.085, 0]} castShadow>
              <cylinderGeometry args={[0.095, 0.072, 0.17, 22]} />
              <meshStandardMaterial color={palette.pot} roughness={0.42} />
            </mesh>
            <mesh position={[0, 0.165, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.082, 20]} />
              <meshStandardMaterial color="#423029" roughness={0.95} />
            </mesh>
            {[
              [0, 0.25, 0, 0.072, 0, 0],
              [-0.065, 0.23, 0.045, 0.056, 0.35, 0.45],
              [0.07, 0.22, 0.03, 0.054, -0.35, -0.4],
              [-0.04, 0.27, -0.055, 0.058, 0.2, -0.3],
              [0.045, 0.28, -0.04, 0.052, -0.25, 0.25],
            ].map(([lx, ly, lz, s, rx, rz], idx) => (
              <mesh key={idx} position={[lx, ly, lz]} rotation={[rx, 0, rz]} scale={[1, 1.35, 0.65]} castShadow>
                <sphereGeometry args={[s, 14, 14]} />
                <meshStandardMaterial color={palette.leaf} roughness={0.68} />
              </mesh>
            ))}
          </group>

          {/* Left front tiny stacked books */}
          <group position={[-0.82, 0.86, 0.18]} rotation={[0, 0.2, 0]}>
            <mesh position={[0, 0.024, 0]} castShadow>
              <boxGeometry args={[0.26, 0.048, 0.34]} />
              <meshStandardMaterial color={palette.bookB} roughness={0.68} />
            </mesh>
            <mesh position={[0.015, 0.068, -0.01]} rotation={[0, -0.26, 0]} castShadow>
              <boxGeometry args={[0.22, 0.04, 0.28]} />
              <meshStandardMaterial color={palette.bookC} roughness={0.68} />
            </mesh>
          </group>
        </group>

        {/* ========== ERGONOMIC SWIVEL CHAIR + SEATED FEMALE DEVELOPER ========== */}
        {/* Stationary grounded base at [0, 0.008, 0.28] — NEVER drifts away from desk */}
        <group position={[0, 0.008, 0.28]}>
          {/* 5-star radial base + casters grounded flat on rug */}
          <mesh position={[0, 0.095, 0]}>
            <cylinderGeometry args={[0.048, 0.062, 0.09, 16]} />
            <meshStandardMaterial color={palette.metal} roughness={0.28} metalness={0.78} />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => {
            const angle = (i * Math.PI * 2) / 5 + 0.3;
            return (
              <group key={i} rotation={[0, angle, 0]}>
                <mesh position={[0.17, 0.072, 0]} rotation={[0, 0, -0.14]} castShadow>
                  <boxGeometry args={[0.32, 0.032, 0.038]} />
                  <meshStandardMaterial color={palette.metal} roughness={0.28} metalness={0.76} />
                </mesh>
                <mesh position={[0.31, 0.028, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.028, 0.028, 0.032, 12]} />
                  <meshStandardMaterial color={palette.chairFrame} roughness={0.65} />
                </mesh>
              </group>
            );
          })}

          {/* Pneumatic gas lift cylinder */}
          <mesh position={[0, 0.28, 0]} castShadow>
            <cylinderGeometry args={[0.032, 0.038, 0.38, 16]} />
            <meshStandardMaterial color={palette.metal} roughness={0.26} metalness={0.82} />
          </mesh>

          {/* ===== SWIVEL UPPER GROUP (rotates gently around vertical Y axis) ===== */}
          <group ref={chairSwivelRef} position={[0, 0.46, 0]}>
            {/* Cushioned seat pan (top at local y = 0.07 -> world y = 0.538) */}
            <RoundedBox args={[0.56, 0.08, 0.52]} radius={0.038} smoothness={3} position={[0, 0.03, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={palette.chairVelvet} roughness={0.78} />
            </RoundedBox>

            {/* Curved metal spine + contoured backrest */}
            <mesh position={[0, 0.16, 0.26]} rotation={[0.25, 0, 0]} castShadow>
              <boxGeometry args={[0.07, 0.28, 0.03]} />
              <meshStandardMaterial color={palette.metal} roughness={0.28} metalness={0.78} />
            </mesh>
            <RoundedBox
              args={[0.5, 0.48, 0.075]}
              radius={0.038}
              smoothness={3}
              position={[0, 0.42, 0.265]}
              rotation={[-0.1, 0, 0]}
              castShadow
            >
              <meshStandardMaterial color={palette.chairVelvet} roughness={0.8} />
            </RoundedBox>

            {/* Minimalist side armrests (clear of torso & typing arms) */}
            {[-0.31, 0.31].map((ax, i) => (
              <group key={i} position={[ax, 0.14, 0.02]}>
                <mesh position={[0, 0, 0]}>
                  <boxGeometry args={[0.03, 0.18, 0.035]} />
                  <meshStandardMaterial color={palette.metal} roughness={0.3} metalness={0.75} />
                </mesh>
                <RoundedBox args={[0.058, 0.028, 0.28]} radius={0.012} smoothness={2} position={[0, 0.095, -0.02]}>
                  <meshStandardMaterial color={palette.chairFrame} roughness={0.6} />
                </RoundedBox>
              </group>
            ))}

            {/* ===== SEATED FEMALE DEVELOPER (anchored squarely on seat!) ===== */}
            <group position={[0, 0.07, 0.02]}>
              {/* Pelvis / seated hips */}
              <RoundedBox args={[0.35, 0.14, 0.28]} radius={0.06} smoothness={3} position={[0, 0.06, 0]} castShadow>
                <meshStandardMaterial color={palette.trousers} roughness={0.78} />
              </RoundedBox>

              {/* Thighs extending forward toward desk (-Z), knees bent 90°, shins & loafers grounded */}
              {[-0.098, 0.098].map((lx, i) => (
                <group key={i} position={[lx, 0.065, -0.04]}>
                  {/* Thigh */}
                  <mesh position={[0, -0.01, -0.17]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                    <capsuleGeometry args={[0.068, 0.23, 8, 16]} />
                    <meshStandardMaterial color={palette.trousers} roughness={0.78} />
                  </mesh>
                  {/* Shin dropping cleanly straight down */}
                  <mesh position={[0, -0.25, -0.3]} castShadow>
                    <capsuleGeometry args={[0.054, 0.32, 8, 16]} />
                    <meshStandardMaterial color={palette.trousers} roughness={0.78} />
                  </mesh>
                  {/* Minimal pearl/cream loafer resting flat on rug */}
                  <RoundedBox args={[0.1, 0.062, 0.18]} radius={0.026} smoothness={2} position={[0, -0.455, -0.35]} castShadow>
                    <meshStandardMaterial color={palette.shoes} roughness={0.5} />
                  </RoundedBox>
                </group>
              ))}

              {/* ===== TORSO PIVOT (breathing + gentle forward working lean) ===== */}
              <group ref={torsoRef} position={[0, 0.11, 0.0]} rotation={[-0.14, 0, 0]}>
                {/* Feminine tailored knit sweater torso */}
                <RoundedBox args={[0.34, 0.42, 0.22]} radius={0.09} smoothness={3} position={[0, 0.2, 0]} castShadow>
                  <meshStandardMaterial color={palette.sweater} roughness={0.8} />
                </RoundedBox>
                {/* Delicate collar accent */}
                <mesh position={[0, 0.405, -0.03]} rotation={[0.15, 0, 0]}>
                  <cylinderGeometry args={[0.088, 0.115, 0.045, 20]} />
                  <meshStandardMaterial color={palette.collar} roughness={0.7} />
                </mesh>

                {/* ===== HEAD & NECK PIVOT ===== */}
                <group ref={headRef} position={[0, 0.45, -0.01]} rotation={[0.24, 0.06, 0]}>
                  {/* Neck */}
                  <mesh position={[0, 0.03, 0]} castShadow>
                    <cylinderGeometry args={[0.048, 0.056, 0.095, 16]} />
                    <meshStandardMaterial color={palette.skin} roughness={0.68} />
                  </mesh>
                  {/* Refined head proportion */}
                  <mesh position={[0, 0.175, 0]} scale={[0.92, 1.04, 0.96]} castShadow>
                    <sphereGeometry args={[0.138, 26, 26]} />
                    <meshStandardMaterial color={palette.skin} roughness={0.68} />
                  </mesh>

                  {/* Delicate minimal face facing -Z toward laptop */}
                  {/* Soft eyes */}
                  {[-0.046, 0.046].map((ex, i) => (
                    <mesh key={i} position={[ex, 0.18, -0.122]}>
                      <sphereGeometry args={[0.012, 10, 10]} />
                      <meshStandardMaterial color="#2a1f28" roughness={0.35} />
                    </mesh>
                  ))}
                  {/* Subtle blush cheeks */}
                  {[-0.072, 0.072].map((bx, i) => (
                    <mesh key={i} position={[bx, 0.152, -0.108]}>
                      <sphereGeometry args={[0.018, 10, 10]} />
                      <meshBasicMaterial color="#e59db5" transparent opacity={0.35} />
                    </mesh>
                  ))}
                  {/* Delicate glasses frames */}
                  <group position={[0, 0.18, -0.131]}>
                    {[-0.047, 0.047].map((gx, i) => (
                      <mesh key={i} position={[gx, 0, 0]}>
                        <torusGeometry args={[0.028, 0.0045, 8, 24]} />
                        <meshStandardMaterial color={palette.glasses} roughness={0.28} metalness={0.65} />
                      </mesh>
                    ))}
                    <mesh position={[0, 0.004, 0]} rotation={[0, 0, Math.PI / 2]}>
                      <cylinderGeometry args={[0.003, 0.003, 0.036, 8]} />
                      <meshStandardMaterial color={palette.glasses} roughness={0.28} metalness={0.65} />
                    </mesh>
                  </group>

                  {/* Carefully sculpted hairstyle (crown + framing locks + flowing back hair) */}
                  <mesh position={[0, 0.215, 0.015]} scale={[1.0, 0.96, 1.02]} castShadow>
                    <sphereGeometry args={[0.146, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.68]} />
                    <meshStandardMaterial color={palette.hair} roughness={0.62} />
                  </mesh>
                  {/* Side framing hair locks */}
                  {[-0.108, 0.108].map((hx, i) => (
                    <mesh key={i} position={[hx, 0.145, -0.025]} rotation={[0.08, 0, hx > 0 ? -0.1 : 0.1]} castShadow>
                      <capsuleGeometry args={[0.038, 0.16, 6, 12]} />
                      <meshStandardMaterial color={palette.hair} roughness={0.62} />
                    </mesh>
                  ))}
                  {/* Flowing back hair curtain */}
                  <mesh
                    ref={hairBackRef}
                    position={[0, 0.06, 0.095]}
                    rotation={[0.14, 0, 0]}
                    scale={[1.08, 1.0, 0.62]}
                    castShadow
                  >
                    <capsuleGeometry args={[0.135, 0.24, 10, 18]} />
                    <meshStandardMaterial color={palette.hair} roughness={0.64} />
                  </mesh>
                </group>

                {/* ===== ARTICULATED LEFT ARM (Shoulder -> Elbow -> Forearm -> Wrist -> Fingers) ===== */}
                <group ref={leftShoulderRef} position={[-0.195, 0.35, -0.02]} rotation={[-0.58, -0.12, -0.16]}>
                  <mesh position={[0, -0.12, 0]} castShadow>
                    <capsuleGeometry args={[0.048, 0.18, 8, 14]} />
                    <meshStandardMaterial color={palette.sweater} roughness={0.8} />
                  </mesh>
                  <group ref={leftForearmRef} position={[0, -0.24, 0]} rotation={[-0.96, 0, 0.18]}>
                    <mesh position={[0, 0, -0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                      <capsuleGeometry args={[0.042, 0.18, 8, 14]} />
                      <meshStandardMaterial color={palette.sweater} roughness={0.8} />
                    </mesh>
                    {/* Wrist & articulated typing hand positioned right over left keyboard keys */}
                    <group ref={leftHandRef} position={[0, 0, -0.26]} rotation={[0.08, 0, 0]}>
                      <RoundedBox args={[0.072, 0.028, 0.068]} radius={0.012} smoothness={2} castShadow>
                        <meshStandardMaterial color={palette.skin} roughness={0.68} />
                      </RoundedBox>
                      <mesh ref={leftFingersARef} position={[-0.018, -0.008, -0.046]} rotation={[-0.18, 0, 0]}>
                        <boxGeometry args={[0.032, 0.016, 0.048]} />
                        <meshStandardMaterial color={palette.skin} roughness={0.68} />
                      </mesh>
                      <mesh ref={leftFingersBRef} position={[0.018, -0.008, -0.044]} rotation={[-0.18, 0, 0]}>
                        <boxGeometry args={[0.03, 0.016, 0.046]} />
                        <meshStandardMaterial color={palette.skin} roughness={0.68} />
                      </mesh>
                    </group>
                  </group>
                </group>

                {/* ===== ARTICULATED RIGHT ARM (Shoulder -> Elbow -> Forearm -> Wrist -> Fingers) ===== */}
                <group ref={rightShoulderRef} position={[0.195, 0.35, -0.02]} rotation={[-0.58, 0.12, 0.16]}>
                  <mesh position={[0, -0.12, 0]} castShadow>
                    <capsuleGeometry args={[0.048, 0.18, 8, 14]} />
                    <meshStandardMaterial color={palette.sweater} roughness={0.8} />
                  </mesh>
                  <group ref={rightForearmRef} position={[0, -0.24, 0]} rotation={[-0.96, 0, -0.18]}>
                    <mesh position={[0, 0, -0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                      <capsuleGeometry args={[0.042, 0.18, 8, 14]} />
                      <meshStandardMaterial color={palette.sweater} roughness={0.8} />
                    </mesh>
                    {/* Wrist & articulated typing hand positioned right over right keyboard keys */}
                    <group ref={rightHandRef} position={[0, 0, -0.26]} rotation={[0.08, 0, 0]}>
                      <RoundedBox args={[0.072, 0.028, 0.068]} radius={0.012} smoothness={2} castShadow>
                        <meshStandardMaterial color={palette.skin} roughness={0.68} />
                      </RoundedBox>
                      <mesh ref={rightFingersARef} position={[-0.018, -0.008, -0.044]} rotation={[-0.18, 0, 0]}>
                        <boxGeometry args={[0.03, 0.016, 0.046]} />
                        <meshStandardMaterial color={palette.skin} roughness={0.68} />
                      </mesh>
                      <mesh ref={rightFingersBRef} position={[0.018, -0.008, -0.046]} rotation={[-0.18, 0, 0]}>
                        <boxGeometry args={[0.032, 0.016, 0.048]} />
                        <meshStandardMaterial color={palette.skin} roughness={0.68} />
                      </mesh>
                    </group>
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>

        {/* Subtle ambient particles */}
        <AmbientParticles
          count={isMobile || isLowPower ? 24 : 44}
          isDark={palette.isDark}
          reducedMotion={reducedMotion}
        />
      </group>
    </>
  );
}

export default function HeroDeveloperStudio({
  isMobile,
  isLowPower,
  prefersReducedMotion,
  inView,
}: HeroDeveloperStudioProps) {
  const palette = useActiveThemePalette();
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 800;
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / h));
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  const maxDpr = isMobile || isLowPower ? 1.25 : 1.75;

  return (
    <Canvas
      shadows={!isLowPower}
      frameloop={inView ? "always" : "demand"}
      dpr={[1, maxDpr]}
      camera={{ position: [3.05, 2.12, 2.65], fov: isMobile ? 42 : 35 }}
      gl={{
        antialias: !isLowPower,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => e.preventDefault(),
          false
        );
      }}
      className="h-full w-full"
      aria-label="Animated miniature 3D female developer studio with typing and swiveling chair"
    >
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={palette.isDark ? 1.8 : 2.2}
          position={[0, 6, 3]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 8, 1]}
          color="#fff6fa"
        />
        <Lightformer
          form="circle"
          intensity={1.5}
          position={[6, 2, 4]}
          scale={5}
          color={palette.isDark ? "#c98baf" : "#f6dce7"}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[-6, 3, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 4, 1]}
          color={palette.isDark ? "#9ec4e6" : "#d8e9fa"}
        />
      </Environment>

      <MiniatureDeveloperStudioScene
        isMobile={isMobile}
        isLowPower={isLowPower}
        reducedMotion={prefersReducedMotion}
        mouseRef={mouseRef}
        scrollRef={scrollRef}
        palette={palette}
      />
    </Canvas>
  );
}
