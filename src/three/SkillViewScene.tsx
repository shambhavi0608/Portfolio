"use client";

import { PerspectiveCamera, View } from "@react-three/drei";
import type { Theme } from "@/components/ThemeProvider";
import {
  SkillIllustration,
  type SkillIllustrationKind,
} from "@/three/SkillIllustrations";

interface SkillViewSceneProps {
  trackRef: React.RefObject<HTMLDivElement | null>;
  kind: SkillIllustrationKind;
  theme: Theme;
  reducedMotion: boolean;
  hovered: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

export default function SkillViewScene({
  trackRef,
  kind,
  theme,
  reducedMotion,
  hovered,
  pointerRef,
}: SkillViewSceneProps) {
  const isLight = theme === "light";

  return (
    <View
      track={trackRef as React.MutableRefObject<HTMLElement>}
      className="absolute inset-0 h-full w-full"
    >
      <PerspectiveCamera makeDefault position={[0, 0.06, 4.35]} fov={36} />

      {/* Theme-aware lighting rig (zero CSS filters on canvas) */}
      <ambientLight intensity={isLight ? 1.15 : 0.72} color={isLight ? "#eef4ff" : "#bfd4ff"} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={isLight ? 2.2 : 2.0}
        color={isLight ? "#ffffff" : "#dbeafe"}
      />
      <directionalLight
        position={[-4, 2, 3]}
        intensity={isLight ? 1.05 : 1.35}
        color={isLight ? "#a5b4fc" : "#78B7E8"}
      />
      <pointLight
        position={[0, -3, 2.8]}
        intensity={isLight ? 0.65 : 1.4}
        color={isLight ? "#38bdf8" : "#B9A4E8"}
      />

      <SkillIllustration
        kind={kind}
        theme={theme}
        reducedMotion={reducedMotion}
        hovered={hovered}
        pointerRef={pointerRef}
      />
    </View>
  );
}
