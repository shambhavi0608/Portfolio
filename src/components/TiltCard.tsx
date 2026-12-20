"use client";

import { useEffect, useRef } from "react";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
  maxTilt?: number;
  onClick?: () => void;
}

/**
 * Zero-re-render 3D tilt card — mutates DOM transforms & glare directly via refs
 * inside requestAnimationFrame instead of calling React useState on mousemove.
 */
export function TiltCard({
  children,
  className = "",
  accentColor = "#C98BAF",
  maxTilt = 8,
  onClick,
}: TiltCardProps) {
  const { isTouch, prefersReducedMotion } = useDeviceCapabilities();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);

  const disabled = isTouch || prefersReducedMotion;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;
      cardRef.current.style.transition = "transform 110ms ease-out";
      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.016, 1.016, 1.016)`;

      if (glareRef.current) {
        glareRef.current.style.opacity = "1";
        glareRef.current.style.background = `radial-gradient(380px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${accentColor}26, rgba(255,255,255,0.06) 35%, transparent 70%)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (disabled || !cardRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    cardRef.current.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor={onClick ? "card" : undefined}
      style={{ transformStyle: "preserve-3d" }}
      className={`relative overflow-hidden ${className}`}
    >
      {!disabled && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
        />
      )}
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}
