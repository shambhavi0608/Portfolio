"use client";

import { PerspectiveCamera, View } from "@react-three/drei";
import type { CrystalShape } from "@/data/portfolio";
import { CrystalObject } from "@/three/CrystalModels";

interface CrystalViewSceneProps {
  trackRef: React.RefObject<HTMLDivElement | null>;
  shape: CrystalShape;
  tint: string;
  reducedMotion: boolean;
  darkSurface: boolean;
}

export default function CrystalViewScene({
  trackRef,
  shape,
  tint,
  reducedMotion,
  darkSurface,
}: CrystalViewSceneProps) {
  return (
    <View
      track={trackRef as React.MutableRefObject<HTMLElement>}
      className="absolute inset-0 h-full w-full"
    >
      <PerspectiveCamera makeDefault position={[0, 0, 4.35]} fov={38} />
      <ambientLight intensity={darkSurface ? 0.65 : 1.05} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-4, -2, 3]} intensity={1.3} color={tint} />
      <pointLight position={[0, 0, 3.2]} intensity={1.5} color={tint} />
      <CrystalObject
        shape={shape}
        tint={tint}
        reducedMotion={reducedMotion}
        darkSurface={darkSurface}
      />
    </View>
  );
}
