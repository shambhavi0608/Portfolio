"use client";

import { useEffect, useRef } from "react";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

type CursorMode = "default" | "interactive" | "card" | "text";

const TEXT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]), textarea, select, [contenteditable="true"], [contenteditable=""]';

const INTERACTIVE_SELECTOR =
  'a[href], button:not([disabled]), [role="menuitem"], summary, [data-cursor="hover"], input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], label[for]';

const CARD_SELECTOR = '[data-cursor="card"], [role="button"]';

function resolveCursorMode(target: Element | null): CursorMode {
  if (!target) return "default";
  if (target.closest(TEXT_SELECTOR)) return "text";
  if (target.closest(INTERACTIVE_SELECTOR)) return "interactive";
  if (target.closest(CARD_SELECTOR)) return "card";
  return "default";
}

function getRingScale(mode: CursorMode, pressed: boolean): number {
  const base =
    mode === "card" ? 1.72 : mode === "interactive" ? 1.44 : mode === "text" ? 0.55 : 1;
  return pressed ? base * 0.84 : base;
}

function getDotScale(mode: CursorMode, pressed: boolean): number {
  if (mode === "text") return 0.4;
  if (pressed) return 1.2;
  if (mode === "interactive") return 0.68;
  if (mode === "card") return 0.82;
  return 1;
}

/**
 * Refined editorial custom cursor:
 * - Zero per-move React re-renders (pure DOM refs + idle-sleeping rAF loop)
 * - Automatic dark/light theme adaptation via CSS custom properties
 * - Hybrid-laptop safe: enables only for pointerType === "mouse"
 * - Sits above fixed navbar & modal portals (z-index: 120) with pointer-events: none
 * - Cleanly restores native I-beam inside inputs/textareas and native cursor on touch/reduced-motion
 */
export function CustomCursor() {
  const { mounted, prefersReducedMotion } = useDeviceCapabilities();
  const layerRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;

    const finePointerQuery = window.matchMedia("(any-pointer: fine)");
    if (!finePointerQuery.matches) return;

    const root = document.documentElement;
    let cursorActive = false;
    let visible = false;
    let mode: CursorMode = "default";
    let pressed = false;
    let hasMoved = false;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let currentRingScale = 1;
    let currentDotScale = 1;
    let rafId = 0;
    let escapeTimer = 0;

    const setNativeHidden = (hide: boolean) => {
      if (hide === cursorActive) return;
      cursorActive = hide;
      root.classList.toggle("has-custom-cursor", hide);
    };

    const applyMode = (next: CursorMode) => {
      if (next === mode) return;
      mode = next;
      if (layerRef.current) {
        layerRef.current.dataset.mode = next;
      }
    };

    const setVisible = (next: boolean) => {
      if (next === visible) return;
      visible = next;
      if (layerRef.current) {
        layerRef.current.dataset.visible = next ? "true" : "false";
      }
    };

    const renderFrame = () => {
      rafId = 0;
      const targetRingScale = getRingScale(mode, pressed);
      const targetDotScale = getDotScale(mode, pressed);

      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      currentRingScale += (targetRingScale - currentRingScale) * 0.22;
      currentDotScale += (targetDotScale - currentDotScale) * 0.28;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX.toFixed(2)}px, ${mouseY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${currentDotScale.toFixed(3)})`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${currentRingScale.toFixed(3)})`;
      }

      const settled =
        Math.abs(mouseX - ringX) < 0.08 &&
        Math.abs(mouseY - ringY) < 0.08 &&
        Math.abs(targetRingScale - currentRingScale) < 0.005 &&
        Math.abs(targetDotScale - currentDotScale) < 0.005;

      if (!settled && visible) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const syncUnderPointer = () => {
      if (!hasMoved || !visible) return;
      const el = document.elementFromPoint(mouseX, mouseY);
      applyMode(resolveCursorMode(el));
      scheduleFrame();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        // User touched screen on a 2-in-1 device: immediately restore native behavior
        setNativeHidden(false);
        setVisible(false);
        hasMoved = false;
        return;
      }

      setNativeHidden(true);
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!hasMoved) {
        // Snap immediately on first entry to avoid diagonal swoop from (-100, -100)
        hasMoved = true;
        ringX = mouseX;
        ringY = mouseY;
      }

      const target = e.target instanceof Element ? e.target : null;
      applyMode(resolveCursorMode(target));
      setVisible(true);
      scheduleFrame();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = true;
      scheduleFrame();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = false;
      syncUnderPointer();
      scheduleFrame();
    };

    const onMouseLeave = () => {
      pressed = false;
      setVisible(false);
      hasMoved = false;
    };

    const onWindowBlur = () => {
      pressed = false;
      setVisible(false);
      hasMoved = false;
    };

    const onScroll = () => {
      syncUnderPointer();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        window.clearTimeout(escapeTimer);
        escapeTimer = window.setTimeout(syncUnderPointer, 60);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onWindowBlur);
    window.addEventListener("keydown", onKeyDown, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(escapeTimer);
      setNativeHidden(false);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [mounted, prefersReducedMotion]);

  if (!mounted || prefersReducedMotion) return null;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      data-visible="false"
      data-mode="default"
      className="custom-cursor-layer"
    >
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}
