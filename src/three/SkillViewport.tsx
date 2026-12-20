"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/components/ThemeProvider";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import type { SkillIllustrationKind } from "@/three/SkillIllustrations";

const SkillViewScene = dynamic(() => import("@/three/SkillViewScene"), {
  ssr: false,
});

interface SkillViewportProps {
  kind: SkillIllustrationKind;
  hovered: boolean;
  hidden?: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  className?: string;
}

export function SkillViewport({
  kind,
  hovered,
  hidden = false,
  pointerRef,
  className = "",
}: SkillViewportProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const { mounted, isLowPower, prefersReducedMotion, hasWebGL } =
    useDeviceCapabilities();

  const canRender3D = mounted && hasWebGL && !isLowPower && !hidden;

  return (
    <div
      ref={trackRef}
      className={`relative h-full w-full pointer-events-none ${className}`}
    >
      {canRender3D ? (
        <SkillViewScene
          trackRef={trackRef}
          kind={kind}
          theme={theme}
          reducedMotion={prefersReducedMotion}
          hovered={hovered}
          pointerRef={pointerRef}
        />
      ) : (
        /* Graceful fallback for low-power / non-WebGL browsers */
        <div
          aria-hidden="true"
          className={`flex h-full w-full items-center justify-center transition-opacity duration-300 ${
            hidden ? "opacity-0" : "opacity-100"
          }`}
        >
          <span
            className={`rounded-2xl border px-4 py-2 font-mono-label text-xs uppercase tracking-widest ${
              theme === "light"
                ? "border-[#3154b8]/25 bg-[#3154b8]/10 text-[#1e3a6e]"
                : "border-[#38bdf8]/35 bg-[#0f2042]/40 text-[#e0f2fe]"
            }`}
          >
            {kind}
          </span>
        </div>
      )}
    </div>
  );
}
