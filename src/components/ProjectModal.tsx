"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Info,
  Users,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { useLenis } from "@/components/SmoothScroll";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { theme } = useTheme();
  const lenis = useLenis();
  const isLight = theme === "light";
  const [mounted, setMounted] = useState(false);
  const [activeShot, setActiveShot] = useState(0);
  const [imgError, setImgError] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset screenshot slide, error state & inner scroll position whenever a new project opens
  useEffect(() => {
    setActiveShot(0);
    setImgError(false);
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  // Reset image error state when switching slides
  useEffect(() => {
    setImgError(false);
  }, [activeShot]);

  // Lock background scroll (including Lenis!) and restore exact position on close
  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const savedScrollY = window.scrollY;
    const scrollbarGap =
      window.innerWidth - document.documentElement.clientWidth;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;

    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarGap > 0) {
      document.body.style.paddingRight = `${scrollbarGap}px`;
    }

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !panelRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !panelRef.current.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      lenis?.start();
      if (Math.abs(window.scrollY - savedScrollY) > 1) {
        window.scrollTo({ top: savedScrollY, behavior: "instant" as ScrollBehavior });
      }
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [project, onClose, lenis]);

  if (!mounted) return null;

  const shots = project?.screenshots ?? [];
  const currentShot = shots[activeShot] ?? shots[0];

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 overscroll-contain"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div
            data-lenis-prevent
            className={`absolute inset-0 backdrop-blur-md ${
              isLight ? "bg-[#263650]/35" : "bg-[#0d0a16]/82"
            }`}
          />

          {/* Modal panel — pinned header + independent scrollable content body */}
          <motion.div
            ref={panelRef}
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="modal-surface relative z-10 flex w-full max-w-3xl max-h-[88vh] flex-col overflow-hidden rounded-3xl overscroll-contain"
          >
            {/* Top accent bar */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 z-20 h-1 rounded-t-3xl"
              style={{
                background: `linear-gradient(90deg, ${project.accentColor}, #B9A4E8, transparent)`,
              }}
            />

            {/* Pinned header (stays reachable while scrolling long project details) */}
            <div
              className={`shrink-0 flex items-start justify-between gap-4 border-b px-5 pt-6 pb-4 sm:px-8 sm:pt-7 sm:pb-5 ${
                isLight ? "border-[#263650]/10" : "border-white/10"
              }`}
            >
              <div className="min-w-0">
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 font-mono-label text-[11px] font-medium ${
                    isLight ? "text-[#263650]" : "text-[#E8DCEB]"
                  }`}
                  style={{
                    borderColor: `${project.accentColor}66`,
                    backgroundColor: `${project.accentColor}22`,
                  }}
                >
                  {project.category}
                </span>
                <h3
                  id={`modal-title-${project.id}`}
                  className={`mt-2.5 font-display text-xl sm:text-3xl font-semibold leading-tight ${
                    isLight ? "text-[#263650]" : "text-[#E8DCEB]"
                  }`}
                >
                  {project.title}
                </h3>
                <p
                  className={`mt-1 text-xs sm:text-sm ${
                    isLight ? "text-[#4b5d7a]" : "text-[#c8bdd4]"
                  }`}
                >
                  {project.subtitle}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                  isLight
                    ? "border-[#263650]/15 bg-[#F6DCE7]/45 text-[#263650] hover:bg-[#F6DCE7]/80"
                    : "border-white/15 bg-white/[0.06] text-[#E8DCEB] hover:border-[#C98BAF]/55 hover:bg-white/12"
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Independent scrollable content area */}
            <div
              ref={scrollBodyRef}
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              style={{ WebkitOverflowScrolling: "touch" }}
              className="clean-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6"
            >
              {/* Meta row */}
              <div
                className={`flex flex-wrap items-center gap-4 font-mono-label text-xs ${
                  isLight ? "text-[#4b5d7a]" : "text-[#b8adc4]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#C98BAF]" />
                  {project.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-[#B9A4E8]" />
                  {project.typeLabel}
                </span>
              </div>

              {/* Screenshot Gallery (preserves aspect ratio with object-contain & graceful fallback) */}
              {currentShot && (
                <div className="mt-5">
                  <div
                    className={`relative overflow-hidden rounded-2xl border ${
                      isLight
                        ? "border-[#263650]/12 bg-[#f8f4fa]"
                        : "border-white/12 bg-[#161120]"
                    }`}
                  >
                    {imgError ? (
                      <div
                        className={`flex min-h-[160px] flex-col items-center justify-center gap-2 px-4 py-8 text-center ${
                          isLight ? "text-[#4b5d7a]" : "text-[#c8bdd4]"
                        }`}
                      >
                        <Info className="h-5 w-5 text-[#C98BAF]" />
                        <p className="text-xs font-medium">
                          Preview unavailable for this slide.
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center p-2 sm:p-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          key={currentShot.src}
                          src={currentShot.src}
                          alt={currentShot.caption}
                          loading="eager"
                          decoding="async"
                          onError={() => setImgError(true)}
                          className="block h-auto max-h-[380px] w-full rounded-xl object-contain"
                        />
                      </div>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <p
                      className={`text-xs leading-snug ${
                        isLight ? "text-[#4b5d7a]" : "text-[#c8bdd4]"
                      }`}
                    >
                      <span className="font-mono-label font-semibold text-[#C98BAF]">
                        {activeShot + 1}/{shots.length}
                      </span>{" "}
                      — {currentShot.caption}
                    </p>

                    {shots.length > 1 && (
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveShot((i) => (i - 1 + shots.length) % shots.length)
                          }
                          aria-label="Previous screenshot"
                          className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                            isLight
                              ? "border-[#263650]/15 bg-white text-[#263650] hover:border-[#C98BAF]"
                              : "border-white/15 bg-white/[0.06] text-[#E8DCEB] hover:border-[#C98BAF]/60"
                          }`}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveShot((i) => (i + 1) % shots.length)}
                          aria-label="Next screenshot"
                          className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                            isLight
                              ? "border-[#263650]/15 bg-white text-[#263650] hover:border-[#C98BAF]"
                              : "border-white/15 bg-white/[0.06] text-[#E8DCEB] hover:border-[#C98BAF]/60"
                          }`}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  {shots.length > 1 && (
                    <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
                      {shots.map((shot, sIdx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveShot(sIdx)}
                          className={`shrink-0 rounded-full border px-3 py-1 font-mono-label text-[10px] transition ${
                            sIdx === activeShot
                              ? "border-[#C98BAF] bg-[#C98BAF]/20 font-semibold " +
                                (isLight ? "text-[#263650]" : "text-white")
                              : isLight
                              ? "border-[#263650]/12 bg-white/70 text-[#4b5d7a] hover:border-[#C98BAF]/50"
                              : "border-white/10 bg-white/[0.04] text-[#b8adc4] hover:border-[#C98BAF]/45"
                          }`}
                        >
                          {shot.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Verified KPI Strip (for Analytics projects) */}
              {project.kpis && project.kpis.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {project.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className={`rounded-2xl border p-3.5 ${
                        isLight
                          ? "border-[#263650]/10 bg-[#FFF8FA]"
                          : "border-white/10 bg-white/[0.04]"
                      }`}
                    >
                      <p
                        className={`font-display text-xl font-semibold tabular-nums ${
                          isLight ? "text-[#263650]" : "text-[#E8DCEB]"
                        }`}
                      >
                        {kpi.value}
                      </p>
                      <p
                        className={`mt-0.5 font-mono-label text-[10px] leading-tight ${
                          isLight ? "text-[#4b5d7a]" : "text-[#b8adc4]"
                        }`}
                      >
                        {kpi.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Problem Statement */}
              {project.problemStatement && (
                <div className="mt-6">
                  <h4
                    className={`font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      isLight ? "text-[#4b5d7a]" : "text-[#b8adc4]"
                    }`}
                  >
                    Business Problem / Context
                  </h4>
                  <p
                    className={`mt-2 text-sm sm:text-[15px] leading-relaxed ${
                      isLight ? "text-[#263650]" : "text-[#E8DCEB]"
                    }`}
                  >
                    {project.problemStatement}
                  </p>
                </div>
              )}

              {/* Highlights */}
              <div className="mt-6">
                <h4
                  className={`font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] ${
                    isLight ? "text-[#4b5d7a]" : "text-[#b8adc4]"
                  }`}
                >
                  Key Highlights &amp; Features
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed ${
                        isLight ? "text-[#263650]" : "text-[#E8DCEB]"
                      }`}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: project.accentColor,
                          boxShadow: `0 0 8px ${project.accentColor}`,
                        }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture & Pipeline */}
              {project.architecture && (
                <div className="mt-6">
                  <h4
                    className={`font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      isLight ? "text-[#4b5d7a]" : "text-[#b8adc4]"
                    }`}
                  >
                    Architecture &amp; Pipeline
                  </h4>
                  <p
                    className={`mt-2 rounded-2xl border p-3.5 text-xs sm:text-sm leading-relaxed ${
                      isLight
                        ? "border-[#263650]/10 bg-[#FFF8FA] text-[#263650]"
                        : "border-white/10 bg-white/[0.04] text-[#d9cee2]"
                    }`}
                  >
                    {project.architecture}
                  </p>
                </div>
              )}

              {/* Verified Insights (for Analytics projects) */}
              {project.insights && project.insights.length > 0 && (
                <div className="mt-6">
                  <h4
                    className={`font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      isLight ? "text-[#4b5d7a]" : "text-[#b8adc4]"
                    }`}
                  >
                    Observed Insights (From Dashboard &amp; Analysis)
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.insights.map((ins, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                          isLight ? "text-[#263650]" : "text-[#d9cee2]"
                        }`}
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C98BAF]" />
                        <span>{ins}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Testing */}
              {project.testingNote && (
                <div className="mt-5">
                  <h4
                    className={`font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      isLight ? "text-[#4b5d7a]" : "text-[#b8adc4]"
                    }`}
                  >
                    Testing &amp; Verification
                  </h4>
                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      isLight ? "text-[#4b5d7a]" : "text-[#c8bdd4]"
                    }`}
                  >
                    {project.testingNote}
                  </p>
                </div>
              )}

              {/* Honest scope / transparency note */}
              {project.scopeNote && (
                <p
                  className={`mt-5 flex items-start gap-2 rounded-2xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                    isLight
                      ? "border-[#C98BAF]/35 bg-[#F6DCE7]/30 text-[#4b5d7a]"
                      : "border-[#C98BAF]/30 bg-[#C98BAF]/10 text-[#d9cee2]"
                  }`}
                >
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C98BAF]" />
                  <span>{project.scopeNote}</span>
                </p>
              )}

              {/* Stack */}
              <div className="mt-6">
                <h4
                  className={`font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] ${
                    isLight ? "text-[#4b5d7a]" : "text-[#b8adc4]"
                  }`}
                >
                  Tech Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        isLight
                          ? "border-[#263650]/12 bg-[#E9DDFB]/45 text-[#263650]"
                          : "border-white/12 bg-white/[0.06] text-[#E8DCEB]"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div
                className={`mt-7 flex flex-wrap items-center gap-3 border-t pt-5 ${
                  isLight ? "border-[#263650]/10" : "border-white/10"
                }`}
              >
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="keep-white inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B9A4E8] to-[#C98BAF] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 hover:shadow-[0_10px_28px_-8px_rgba(201,139,175,0.5)]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Demo
                  </a>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                      isLight
                        ? "border-[#263650]/16 bg-white text-[#263650] hover:border-[#C98BAF]"
                        : "border-white/15 bg-white/[0.06] text-white hover:border-[#C98BAF]/60 hover:bg-white/10"
                    }`}
                  >
                    <Github className="h-4 w-4 text-[#C98BAF]" />
                    View Source on GitHub
                  </a>
                ) : (
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border border-dashed px-4 py-2 text-xs font-medium ${
                      isLight
                        ? "border-[#263650]/25 bg-[#FFF8FA] text-[#4b5d7a]"
                        : "border-white/20 bg-white/[0.03] text-[#b8adc4]"
                    }`}
                  >
                    <Github className="h-4 w-4" />
                    {project.githubTodo}
                  </span>
                )}

                {!project.liveUrl && (
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border border-dashed px-3.5 py-2 text-xs font-medium ${
                      isLight
                        ? "border-[#263650]/25 bg-[#FFF8FA] text-[#4b5d7a]"
                        : "border-white/20 bg-white/[0.03] text-[#b8adc4]"
                    }`}
                  >
                    <Info className="h-3.5 w-3.5 text-[#C98BAF]" />
                    {project.liveTodo}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
