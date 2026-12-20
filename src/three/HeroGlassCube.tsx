"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";

interface HeroGlassCubeProps {
  isMobile: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  inView: boolean;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function DustParticles({
  count,
  reducedMotion,
}: {
  count: number;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Points | null>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#B9A4E8"),
      new THREE.Color("#C98BAF"),
      new THREE.Color("#78B7E8"),
      new THREE.Color("#ffffff"),
    ];

    for (let i = 0; i < count; i++) {
      const r = 4.2 + seededRandom(i * 3 + 1) * 11;
      const theta = seededRandom(i * 3 + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seededRandom(i * 3 + 3) - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) - 2.2;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.y += delta * 0.022;
    ref.current.rotation.x += delta * 0.008;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Luminous soft orbs positioned behind the glass cube so MeshTransmissionMaterial
 * visibly refracts vivid blue, violet, and pink light across every bevel.
 */
function RefractionBackdrop({
  xOffset,
  reducedMotion,
}: {
  xOffset: number;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.z = Math.sin(t * 0.25) * 0.14;
  });

  return (
    <group ref={groupRef} position={[xOffset, 0, -2.5]}>
      <mesh position={[0, 1.45, -0.5]}>
        <sphereGeometry args={[1.05, 24, 24]} />
        <meshBasicMaterial color="#E8DCEB" transparent opacity={0.44} depthWrite={false} />
      </mesh>
      <mesh position={[1.15, 0.8, -0.25]}>
        <sphereGeometry args={[0.92, 24, 24]} />
        <meshBasicMaterial color="#C98BAF" transparent opacity={0.68} />
      </mesh>
      <mesh position={[-1.02, -0.78, -0.1]}>
        <sphereGeometry args={[0.84, 24, 24]} />
        <meshBasicMaterial color="#78B7E8" transparent opacity={0.68} />
      </mesh>
      <mesh position={[0.1, -0.1, -0.6]} rotation={[0.45, 0.2, 0.2]}>
        <torusGeometry args={[1.45, 0.16, 16, 64]} />
        <meshBasicMaterial color="#B9A4E8" transparent opacity={0.58} />
      </mesh>
    </group>
  );
}

function GlassCubeAssembly({
  isMobile,
  reducedMotion,
  scrollRef,
  mouseRef,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const cubeGroupRef = useRef<THREE.Group | null>(null);
  const innerCoreRef = useRef<THREE.Mesh | null>(null);
  const edgeRingRef = useRef<THREE.Mesh | null>(null);
  const { camera } = useThree();

  const xOffset = isMobile ? 0 : 2.38;
  const baseScale = isMobile ? 1.32 : 1.96;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mx * 0.48, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -my * 0.32 - s * 0.35, 0.05);
    camera.lookAt(xOffset * 0.25, -s * 0.15, 0);

    if (cubeGroupRef.current) {
      const targetRotX = (reducedMotion ? 0.42 : 0.42 + t * 0.11) + my * 0.34 + s * 1.1;
      const targetRotY = (reducedMotion ? -0.55 : -0.55 + t * 0.18) + mx * 0.45 + s * 1.6;
      const targetRotZ = (reducedMotion ? 0.16 : 0.16 + Math.sin(t * 0.3) * 0.08) - mx * 0.14;

      cubeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        cubeGroupRef.current.rotation.x,
        targetRotX,
        0.07
      );
      cubeGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        cubeGroupRef.current.rotation.y,
        targetRotY,
        0.07
      );
      cubeGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        cubeGroupRef.current.rotation.z,
        targetRotZ,
        0.07
      );

      const scaleFactor = 1 - s * 0.18;
      const nextScale = THREE.MathUtils.lerp(
        cubeGroupRef.current.scale.x,
        scaleFactor,
        0.08
      );
      cubeGroupRef.current.scale.setScalar(nextScale);
    }

    if (innerCoreRef.current && !reducedMotion) {
      innerCoreRef.current.rotation.y -= delta * 0.38;
      innerCoreRef.current.rotation.x += delta * 0.24;
    }

    if (edgeRingRef.current && !reducedMotion) {
      edgeRingRef.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <group position={[xOffset, isMobile ? 0.5 : 0.08, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.18}
        floatIntensity={reducedMotion ? 0 : 0.36}
      >
        <group ref={cubeGroupRef}>
          <mesh ref={innerCoreRef} scale={isMobile ? 0.46 : 0.62}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#c8bfff"
              emissive="#B9A4E8"
              emissiveIntensity={1.6}
              roughness={0.18}
              metalness={0.8}
            />
          </mesh>

          <mesh scale={isMobile ? 0.62 : 0.85} rotation={[0.4, 0.7, 0.2]}>
            <octahedronGeometry args={[1, 0]} />
            <meshBasicMaterial
              color="#C98BAF"
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>

          <RoundedBox
            args={[baseScale, baseScale, baseScale]}
            radius={0.22}
            smoothness={isMobile ? 3 : 5}
          >
            <MeshTransmissionMaterial
              backside={!isMobile}
              samples={isMobile ? 3 : 6}
              resolution={isMobile ? 256 : 512}
              thickness={1.45}
              roughness={0.07}
              transmission={0.98}
              ior={1.45}
              chromaticAberration={0.12}
              anisotropicBlur={0.24}
              distortion={0.12}
              distortionScale={0.25}
              temporalDistortion={reducedMotion ? 0 : 0.08}
              iridescence={1}
              iridescenceIOR={1.38}
              iridescenceThicknessRange={[140, 560]}
              clearcoat={1}
              clearcoatRoughness={0.04}
              attenuationDistance={2.8}
              attenuationColor="#9c8eff"
              color="#f2efff"
            />
          </RoundedBox>

          <mesh ref={edgeRingRef} rotation={[Math.PI * 0.42, 0.22, 0]}>
            <torusGeometry args={[baseScale * 0.82, 0.014, 12, 84]} />
            <meshStandardMaterial
              color="#78B7E8"
              emissive="#78B7E8"
              emissiveIntensity={1.4}
              roughness={0.15}
              metalness={0.9}
              transparent
              opacity={0.78}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export default function HeroGlassCube({
  isMobile,
  isLowPower,
  prefersReducedMotion,
  inView,
}: HeroGlassCubeProps) {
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
  const dustCount = isMobile || isLowPower ? 140 : 320;
  const xOffset = isMobile ? 0 : 2.38;

  return (
    <Canvas
      frameloop={inView ? "always" : "demand"}
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0, isMobile ? 7.6 : 6.9], fov: 40 }}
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
      aria-label="Interactive iridescent 3D glass cube"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 7, 5]} intensity={2.1} color="#e5dcff" />
      <directionalLight position={[-5, -2, 3]} intensity={1.3} color="#78B7E8" />
      <pointLight position={[2.5, 2.2, 3.5]} intensity={3.2} color="#C98BAF" distance={14} />
      <pointLight position={[-1.5, -2, 2.5]} intensity={2.4} color="#B9A4E8" distance={12} />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.6}
          position={[0, 7, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 12, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="ring"
          intensity={3.2}
          position={[-6, 2, 4]}
          rotation={[0, Math.PI / 3, 0]}
          scale={8}
          color="#78B7E8"
        />
        <Lightformer
          form="circle"
          intensity={3.4}
          position={[7, 1, 5]}
          scale={6}
          color="#C98BAF"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[0, -6, 3]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[16, 4, 1]}
          color="#B9A4E8"
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          position={[4, 4, -5]}
          scale={[2, 10, 1]}
          color="#c4b5fd"
        />
      </Environment>

      <RefractionBackdrop xOffset={xOffset} reducedMotion={prefersReducedMotion} />
      <DustParticles count={dustCount} reducedMotion={prefersReducedMotion} />
      <GlassCubeAssembly
        isMobile={isMobile}
        reducedMotion={prefersReducedMotion}
        scrollRef={scrollRef}
        mouseRef={mouseRef}
      />
    </Canvas>
  );
}
