"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, View } from "@react-three/drei";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useTheme } from "@/components/ThemeProvider";
import { CanvasErrorBoundary } from "@/components/CanvasErrorBoundary";

/**
 * Single shared WebGL Canvas rendering every drei <View> crystal & skill card
 * across About, Skills, and Contact — keeping total WebGL contexts to 2.
 */
export function SharedCrystalCanvas() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const { mounted, isMobile, isLowPower, hasWebGL } = useDeviceCapabilities();
  const [eventSource, setEventSource] = useState<HTMLElement | undefined>(
    undefined
  );

  useEffect(() => {
    setEventSource(document.body);
  }, []);

  if (!mounted || !hasWebGL || isLowPower || !eventSource) return null;

  return (
    <CanvasErrorBoundary fallback={null}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[15]"
      >
        <Canvas
          eventSource={eventSource}
          dpr={[1, isMobile ? 1.2 : 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              "webglcontextlost",
              (event) => {
                event.preventDefault();
              },
              false
            );
          }}
          style={{
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={isLight ? 2.6 : 3.0}
              position={[0, 6, 3]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[8, 12, 1]}
              color={isLight ? "#f8fbff" : "#ffffff"}
            />
            <Lightformer
              form="ring"
              intensity={isLight ? 1.8 : 2.6}
              position={[-6, 2, 4]}
              scale={8}
              color={isLight ? "#93c5fd" : "#38bdf8"}
            />
            <Lightformer
              form="circle"
              intensity={isLight ? 1.6 : 2.8}
              position={[6, 2, 5]}
              scale={6}
              color={isLight ? "#c4b5fd" : "#C98BAF"}
            />
            <Lightformer
              form="rect"
              intensity={isLight ? 1.4 : 2.2}
              position={[0, -5, 4]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[14, 5, 1]}
              color={isLight ? "#a5b4fc" : "#B9A4E8"}
            />
          </Environment>
          <View.Port />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
