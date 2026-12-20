"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ExternalLink, Github, Info, Users, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;

    // Remember trigger element to restore focus on close
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into dialog cleanly on next frame
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      // Keyboard focus trap strictly inside [role="dialog"]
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
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div
            className={`absolute inset-0 backdrop-blur-md ${
              isLight ? "bg-[#263650]/35" : "bg-[#0d0a16]/80"
            }`}
          />

          {/* Modal panel (theme-aware frosted editorial glass) */}
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="modal-surface relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            {/* Top accent bar */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
              style={{
                background: `linear-gradient(90deg, ${project.accentColor}, #B9A4E8, transparent)`,
              }}
            />

            <div className="flex items-start justify-between gap-4">
              <div>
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
                  className={`mt-3 font-display text-2xl sm:text-3xl font-semibold ${
                    isLight ? "text-[#263650]" : "text-[#E8DCEB]"
                  }`}
                >
                  {project.title}
                </h3>
                <p
                  className={`mt-1 text-sm sm:text-base ${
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

            {/* Meta row */}
            <div
              className={`mt-5 flex flex-wrap items-center gap-4 font-mono-label text-xs ${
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

            {/* Problem Statement */}
            {project.problemStatement && (
              <div className="mt-6">
                <h4
                  className={`font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] ${
                    isLight ? "text-[#4b5d7a]" : "text-[#b8adc4]"
                  }`}
                >
                  Problem Statement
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
                Key Highlights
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
                  Architecture &amp; Flow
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
              className={`mt-8 flex flex-wrap items-center gap-3 border-t pt-6 ${
                isLight ? "border-[#263650]/10" : "border-white/10"
              }`}
            >
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="keep-white inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B9A4E8] to-[#C98BAF] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 hover:shadow-[0_10px_28px_-8px_rgba(201,139,175,0.5)]"
                >
                  <Github className="h-4 w-4" />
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

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                    isLight
                      ? "border-[#263650]/16 bg-white text-[#263650] hover:border-[#C98BAF]"
                      : "border-white/15 bg-white/[0.06] text-white hover:border-[#C98BAF]/60 hover:bg-white/10"
                  }`}
                >
                  <ExternalLink className="h-4 w-4 text-[#C98BAF]" />
                  Live Demo
                </a>
              ) : (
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
