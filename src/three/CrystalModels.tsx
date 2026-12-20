"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { CrystalShape } from "@/data/portfolio";

interface CrystalModelProps {
  shape: CrystalShape;
  tint: string;
  reducedMotion?: boolean;
  darkSurface?: boolean;
}

/**
 * High-gloss translucent iridescent glass material optimized for multiple
 * simultaneous drei <View> scenes inside ONE shared WebGL Canvas.
 * Avoids per-mesh Three.js transmission FBO passes (prevents WebGL context loss).
 */
function GlassMaterial({
  tint,
  darkSurface = false,
}: {
  tint: string;
  darkSurface?: boolean;
}) {
  return (
    <meshPhysicalMaterial
      color={darkSurface ? "#efeaff" : "#f7fbff"}
      emissive={tint}
      emissiveIntensity={darkSurface ? 0.28 : 0.14}
      metalness={0.14}
      roughness={0.04}
      ior={1.55}
      reflectivity={1}
      transparent
      opacity={darkSurface ? 0.56 : 0.62}
      iridescence={1}
      iridescenceIOR={1.45}
      iridescenceThicknessRange={[160, 580]}
      clearcoat={1}
      clearcoatRoughness={0.02}
      envMapIntensity={2.35}
      depthWrite={false}
    />
  );
}

/** Thin bright rim-highlight material for crystal facets/edges */
function EdgeGloss() {
  return (
    <meshBasicMaterial
      color="#ffffff"
      wireframe
      transparent
      opacity={0.34}
      blending={THREE.AdditiveBlending}
      depthWrite={false}
    />
  );
}

export function CrystalObject({
  shape,
  tint,
  reducedMotion = false,
  darkSurface = false,
}: CrystalModelProps) {
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y += delta * 0.48;
    groupRef.current.rotation.x += delta * 0.14;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 2.0}
      rotationIntensity={reducedMotion ? 0 : 0.26}
      floatIntensity={reducedMotion ? 0 : 0.28}
    >
      <group ref={groupRef} scale={darkSurface ? 0.88 : 1}>
        {shape === "torus" && (
          <group rotation={[0.42, 0.2, 0]}>
            <mesh>
              <torusGeometry args={[0.92, 0.32, 32, 64]} />
              <GlassMaterial tint={tint} darkSurface={darkSurface} />
            </mesh>
            <mesh>
              <torusGeometry args={[0.92, 0.055, 16, 48]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={tint}
                emissiveIntensity={0.85}
                roughness={0.12}
                metalness={0.85}
              />
            </mesh>
            <mesh>
              <torusGeometry args={[0.92, 0.33, 12, 32]} />
              <EdgeGloss />
            </mesh>
          </group>
        )}

        {shape === "molecule" && (
          <group scale={0.94}>
            {[
              [0, 0, 0, 0.44],
              [0.88, 0.42, 0.15, 0.26],
              [-0.82, 0.36, -0.22, 0.24],
              [0.24, -0.82, 0.34, 0.28],
              [-0.36, 0.72, 0.45, 0.2],
            ].map(([x, y, z, r], i) => (
              <group key={i} position={[x, y, z]}>
                <mesh>
                  <sphereGeometry args={[r, 24, 24]} />
                  <GlassMaterial tint={tint} darkSurface={darkSurface} />
                </mesh>
                <mesh>
                  <sphereGeometry args={[r * 0.42, 14, 14]} />
                  <meshStandardMaterial
                    color="#ffffff"
                    emissive={tint}
                    emissiveIntensity={0.9}
                    roughness={0.15}
                    metalness={0.7}
                  />
                </mesh>
              </group>
            ))}
            {[
              { pos: [0.44, 0.21, 0.075], rot: [0, 0.16, -1.12], len: 0.96 },
              { pos: [-0.41, 0.18, -0.11], rot: [0.22, 0, 1.15], len: 0.92 },
              { pos: [0.12, -0.41, 0.17], rot: [0.38, 0, -0.28], len: 0.9 },
              { pos: [-0.18, 0.36, 0.22], rot: [-0.52, 0, 0.42], len: 0.88 },
            ].map((b, i) => (
              <mesh
                key={i}
                position={b.pos as [number, number, number]}
                rotation={b.rot as [number, number, number]}
              >
                <cylinderGeometry args={[0.042, 0.042, b.len, 12]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={tint}
                  emissiveIntensity={0.65}
                  roughness={0.12}
                  metalness={0.75}
                />
              </mesh>
            ))}
          </group>
        )}

        {shape === "globe" && (
          <group>
            <mesh>
              <sphereGeometry args={[1.05, 32, 32]} />
              <GlassMaterial tint={tint} darkSurface={darkSurface} />
            </mesh>
            <mesh scale={0.78}>
              <icosahedronGeometry args={[1, 2]} />
              <meshBasicMaterial
                color={tint}
                wireframe
                transparent
                opacity={0.72}
              />
            </mesh>
            <mesh scale={0.4}>
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={tint}
                emissiveIntensity={1.0}
                roughness={0.15}
                metalness={0.6}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
              <torusGeometry args={[1.28, 0.028, 12, 64]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={tint}
                emissiveIntensity={0.95}
                roughness={0.12}
                metalness={0.85}
              />
            </mesh>
          </group>
        )}

        {shape === "icosahedron" && (
          <group>
            <mesh scale={1.08}>
              <icosahedronGeometry args={[1, 0]} />
              <GlassMaterial tint={tint} darkSurface={darkSurface} />
            </mesh>
            <mesh scale={1.09}>
              <icosahedronGeometry args={[1, 0]} />
              <EdgeGloss />
            </mesh>
            <mesh scale={0.56}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={tint}
                emissiveIntensity={1.1}
                roughness={0.12}
                metalness={0.8}
              />
            </mesh>
          </group>
        )}

        {shape === "octahedron" && (
          <group>
            <mesh scale={[0.96, 1.24, 0.96]}>
              <octahedronGeometry args={[1, 0]} />
              <GlassMaterial tint={tint} darkSurface={darkSurface} />
            </mesh>
            <mesh scale={[0.97, 1.25, 0.97]}>
              <octahedronGeometry args={[1, 0]} />
              <EdgeGloss />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} scale={1.16}>
              <torusGeometry args={[0.95, 0.032, 12, 48]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={tint}
                emissiveIntensity={0.85}
                metalness={0.85}
                roughness={0.12}
              />
            </mesh>
          </group>
        )}

        {shape === "knot" && (
          <group scale={0.68}>
            <mesh>
              <torusKnotGeometry args={[1.05, 0.3, 100, 18, 2, 3]} />
              <GlassMaterial tint={tint} darkSurface={darkSurface} />
            </mesh>
            <mesh>
              <torusKnotGeometry args={[1.05, 0.06, 80, 8, 2, 3]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={tint}
                emissiveIntensity={0.95}
                roughness={0.1}
                metalness={0.85}
              />
            </mesh>
          </group>
        )}

        {shape === "gem" && (
          <group rotation={[0.15, 0.4, 0.1]}>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.62, 1.02, 0.56, 8]} />
              <GlassMaterial tint={tint} darkSurface={darkSurface} />
            </mesh>
            <mesh position={[0, -0.58, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[1.02, 1.05, 8]} />
              <GlassMaterial tint={tint} darkSurface={darkSurface} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.63, 1.03, 0.57, 8]} />
              <EdgeGloss />
            </mesh>
            <mesh position={[0, 0.02, 0]} scale={0.44}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={tint}
                emissiveIntensity={1.2}
                roughness={0.15}
                metalness={0.85}
              />
            </mesh>
          </group>
        )}

        {shape === "prism" && (
          <group>
            <RoundedBox args={[1.38, 1.38, 1.38]} radius={0.18} smoothness={4}>
              <GlassMaterial tint={tint} darkSurface={darkSurface} />
            </RoundedBox>
            <mesh scale={0.62} rotation={[0.45, 0.65, 0]}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#fff3df"
                emissive={tint}
                emissiveIntensity={1.35}
                roughness={0.12}
                metalness={0.85}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2.2, 0.3, 0]}>
              <torusGeometry args={[1.08, 0.024, 12, 64]} />
              <meshStandardMaterial
                color="#ffd7a3"
                emissive={tint}
                emissiveIntensity={1.0}
                roughness={0.15}
                metalness={0.9}
              />
            </mesh>
          </group>
        )}
      </group>
    </Float>
  );
}
