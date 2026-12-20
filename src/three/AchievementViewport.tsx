"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/components/ThemeProvider";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import type { AchievementIllustrationKind } from "@/three/AchievementIllustrations";

const AchievementViewScene = dynamic(
  () => import("@/three/AchievementViewScene"),
  { ssr: false }
);

interface AchievementViewportProps {
  kind: AchievementIllustrationKind;
  hovered: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  className?: string;
}

export function AchievementViewport({
  kind,
  hovered,
  pointerRef,
  className = "",
}: AchievementViewportProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const { mounted, isLowPower, prefersReducedMotion, hasWebGL } =
    useDeviceCapabilities();

  const canRender3D = mounted && hasWebGL && !isLowPower;

  return (
    <div
      ref={trackRef}
      className={`relative h-full w-full pointer-events-none ${className}`}
    >
      {canRender3D ? (
        <AchievementViewScene
          trackRef={trackRef}
          kind={kind}
          theme={theme}
          reducedMotion={prefersReducedMotion}
          hovered={hovered}
          pointerRef={pointerRef}
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center"
        >
          <span
            className={`rounded-2xl border px-3 py-1.5 font-mono-label text-[10px] uppercase tracking-widest ${
              theme === "light"
                ? "border-[#263650]/20 bg-[#F6DCE7]/60 text-[#263650]"
                : "border-[#C98BAF]/35 bg-[#292033]/60 text-[#E8DCEB]"
            }`}
          >
            {kind}
          </span>
        </div>
      )}
    </div>
  );
}
