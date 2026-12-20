"use client";

import { PerspectiveCamera, View } from "@react-three/drei";
import type { Theme } from "@/components/ThemeProvider";
import {
  AchievementIllustration,
  type AchievementIllustrationKind,
} from "@/three/AchievementIllustrations";

interface AchievementViewSceneProps {
  trackRef: React.RefObject<HTMLDivElement | null>;
  kind: AchievementIllustrationKind;
  theme: Theme;
  reducedMotion: boolean;
  hovered: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

export default function AchievementViewScene({
  trackRef,
  kind,
  theme,
  reducedMotion,
  hovered,
  pointerRef,
}: AchievementViewSceneProps) {
  const isLight = theme === "light";

  return (
    <View
      track={trackRef as React.MutableRefObject<HTMLElement>}
      className="absolute inset-0 h-full w-full"
    >
      <PerspectiveCamera makeDefault position={[0, 0.06, 4.35]} fov={36} />

      <ambientLight
        intensity={isLight ? 1.15 : 0.72}
        color={isLight ? "#fff8fa" : "#e8dceb"}
      />
      <directionalLight
        position={[4, 6, 5]}
        intensity={isLight ? 2.15 : 1.95}
        color={isLight ? "#ffffff" : "#f3e8f6"}
      />
      <directionalLight
        position={[-4, 2, 3]}
        intensity={isLight ? 1.0 : 1.25}
        color={isLight ? "#e9ddfb" : "#78b7e8"}
      />
      <pointLight
        position={[0, -3, 2.8]}
        intensity={isLight ? 0.65 : 1.35}
        color="#c98baf"
      />

      <AchievementIllustration
        kind={kind}
        theme={theme}
        reducedMotion={reducedMotion}
        hovered={hovered}
        pointerRef={pointerRef}
      />
    </View>
  );
}
