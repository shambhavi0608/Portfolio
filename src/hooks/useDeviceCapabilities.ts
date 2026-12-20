"use client";

import { useEffect, useState } from "react";

interface DeviceCapabilities {
  mounted: boolean;
  isMobile: boolean;
  isDesktop: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  isTouch: boolean;
  hasWebGL: boolean;
}

// Cache WebGL detection once so resize events never leak extra WebGL contexts
let cachedHasWebGL: boolean | null = null;

function detectWebGLOnce(): boolean {
  if (cachedHasWebGL !== null) return cachedHasWebGL;
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    const supported = Boolean(window.WebGLRenderingContext && gl);
    if (gl && "getExtension" in gl) {
      const loseExt = (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context");
      loseExt?.loseContext();
    }
    cachedHasWebGL = supported;
    return supported;
  } catch {
    cachedHasWebGL = false;
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    mounted: false,
    isMobile: false,
    isDesktop: true,
    isLowPower: false,
    prefersReducedMotion: false,
    isTouch: false,
    hasWebGL: true,
  });

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(pointer: coarse)");
    const hasWebGL = detectWebGLOnce();

    const update = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isDesktop = width >= 1024;
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
      const isLowPower = cores <= 2 || memory <= 2;

      setCaps({
        mounted: true,
        isMobile,
        isDesktop,
        isLowPower,
        prefersReducedMotion: reducedQuery.matches,
        isTouch: touchQuery.matches || "ontouchstart" in window,
        hasWebGL,
      });
    };

    update();
    window.addEventListener("resize", update, { passive: true });
    reducedQuery.addEventListener("change", update);
    touchQuery.addEventListener("change", update);

    return () => {
      window.removeEventListener("resize", update);
      reducedQuery.removeEventListener("change", update);
      touchQuery.removeEventListener("change", update);
    };
  }, []);

  return caps;
}
