"use client";

import { useEffect, useRef } from "react";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

export function CustomCursor() {
  const { mounted, isTouch, prefersReducedMotion } = useDeviceCapabilities();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const hoveringRef = useRef(false);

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

      if (wrapperRef.current && wrapperRef.current.style.opacity !== "1") {
        wrapperRef.current.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest(
          'a, button, [role="button"], input, textarea, [data-cursor="hover"]'
        )
      );
      if (interactive !== hoveringRef.current) {
        hoveringRef.current = interactive;
        if (ringRef.current) {
          ringRef.current.style.borderColor = interactive
            ? "rgba(201, 139, 175, 0.9)"
            : "rgba(185, 164, 232, 0.55)";
          ringRef.current.style.backgroundColor = interactive
            ? "rgba(201, 139, 175, 0.12)"
            : "transparent";
        }
      }
    };

    const onLeave = () => {
      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = "0";
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        const s = hoveringRef.current ? 1.5 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${s})`;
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
  }, [mounted, isTouch, prefersReducedMotion]);

  if (!mounted || isTouch || prefersReducedMotion) return null;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65] opacity-0 transition-opacity duration-300"
    >
      {/* Soft ambient glow trail */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-56 w-56 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(185,164,232,0.14) 0%, rgba(201,139,175,0.08) 40%, transparent 72%)",
          willChange: "transform",
        }}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="absolute top-0 left-0 h-8 w-8 rounded-full border transition-[border-color,background-color] duration-200"
        style={{
          borderColor: "rgba(185, 164, 232, 0.55)",
          backgroundColor: "transparent",
          willChange: "transform",
        }}
      />
      {/* Core dot */}
      <div
        ref={dotRef}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-white"
        style={{
          boxShadow: "0 0 10px rgba(201, 139, 175, 0.85)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
