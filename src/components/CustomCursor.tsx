"use client";

import { useEffect, useRef, useState } from "react";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

export function CustomCursor() {
  const { mounted, isTouch, prefersReducedMotion } = useDeviceCapabilities();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!mounted || isTouch || prefersReducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let glowX = -100;
    let glowY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="hover"]'
      );
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${hovering ? 1.55 : 1})`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [mounted, isTouch, prefersReducedMotion, hovering]);

  if (!mounted || isTouch || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[65] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Soft ambient glow trail */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-56 w-56 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(124,92,255,0.14) 0%, rgba(34,211,238,0.08) 40%, transparent 72%)",
          willChange: "transform",
        }}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="absolute top-0 left-0 h-8 w-8 rounded-full border transition-[border-color,background-color] duration-200"
        style={{
          borderColor: hovering
            ? "rgba(34, 211, 238, 0.85)"
            : "rgba(167, 139, 250, 0.55)",
          backgroundColor: hovering
            ? "rgba(34, 211, 238, 0.08)"
            : "transparent",
          willChange: "transform",
        }}
      />
      {/* Core dot */}
      <div
        ref={dotRef}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-white"
        style={{
          boxShadow: "0 0 10px rgba(34, 211, 238, 0.9)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
