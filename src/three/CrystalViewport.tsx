"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import type { CrystalShape } from "@/data/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const CrystalViewScene = dynamic(() => import("@/three/CrystalViewScene"), {
  ssr: false,
});

interface CrystalViewportProps {
  shape: CrystalShape;
  tint: string;
  className?: string;
  darkSurface?: boolean;
  hidden?: boolean;
}

export function CrystalViewport({
  shape,
  tint,
  className = "",
  darkSurface = false,
  hidden = false,
}: CrystalViewportProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { mounted, isLowPower, prefersReducedMotion, hasWebGL } =
    useDeviceCapabilities();

  const canRender3D = mounted && hasWebGL && !isLowPower && !hidden;

  return (
    <div
      ref={trackRef}
      className={`relative h-full w-full pointer-events-none ${className}`}
    >
      {canRender3D ? (
        <CrystalViewScene
          trackRef={trackRef}
          shape={shape}
          tint={tint}
          reducedMotion={prefersReducedMotion}
          darkSurface={darkSurface}
        />
      ) : (
        <div
          aria-hidden="true"
          className={`flex h-full w-full items-center justify-center transition-opacity duration-300 ${
            hidden ? "opacity-0" : "opacity-100"
          }`}
        >
          <div
            className="h-24 w-24 rounded-full border border-white/50 shadow-inner"
            style={{
              background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.85), ${tint}55 58%, rgba(255,255,255,0.2))`,
              boxShadow: `0 18px 40px -12px ${tint}88`,
            }}
          />
        </div>
      )}
    </div>
  );
}
