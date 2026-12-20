"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Github } from "lucide-react";
import { PORTFOLIO, type ProjectItem } from "@/data/portfolio";
import { TiltCard } from "@/components/TiltCard";
import { ProjectModal } from "@/components/ProjectModal";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const { isMobile, prefersReducedMotion } = useDeviceCapabilities();

  const applyTilt = !isMobile && !prefersReducedMotion;

  return (
    <section id="projects" className="relative py-24 sm:py-36 overflow-x-clip">
      {/* Reference C: Warm amber & subtle violet atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-32 h-[540px] w-[540px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(201,139,175,0.18) 0%, rgba(201,139,175,0) 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -right-28 h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(185,164,232,0.18) 0%, rgba(185,164,232,0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#C98BAF]/35 bg-[#C98BAF]/10 px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[#ffd7a3]">
              03 // selected work
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] text-white">
              Featured <span className="font-editorial text-amber-gradient font-normal">Projects</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-[#9fa8c2]">
            Five builds across full-stack engineering, data analytics, AI integration, and systems security. Hover to straighten; click to explore.
          </p>
        </motion.div>

        {/* Reference C: Tilted, overlapping 3D-perspective cards */}
        <div className="perspective-1400 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-8">
          {PORTFOLIO.projects.map((project, idx) => {
            const isHeroCard = idx === 0;
            const overlapClass =
              applyTilt && !isHeroCard
                ? idx % 3 === 1
                  ? "xl:-ml-1.5 xl:mt-3"
                  : idx % 3 === 2
                  ? "xl:-ml-1.5 xl:-mt-1.5"
                  : "xl:mt-1.5"
                : "";

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.52, delay: idx * 0.04 }}
                style={
                  applyTilt
                    ? {
                        rotate: `${project.defaultTilt}deg`,
                      }
                    : undefined
                }
                whileHover={
                  applyTilt
                    ? {
                        rotate: "0deg",
                        y: -12,
                        scale: 1.03,
                        zIndex: 30,
                        transition: {
                          type: "spring",
                          stiffness: 260,
                          damping: 22,
                        },
                      }
                    : undefined
                }
                className={`relative transition-[z-index] hover:z-30 ${
                  isHeroCard ? "md:col-span-2 lg:col-span-2" : ""
                } ${overlapClass}`}
              >
                <TiltCard
                  accentColor={project.accentColor}
                  maxTilt={5.5}
                  onClick={() => setSelectedProject(project)}
                  className="dark-glass dark-glass-amber-hover group h-full cursor-pointer rounded-[28px] p-6 sm:p-7"
                >
                  <article className="flex h-full flex-col">
                    {/* Top meta bar */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="font-mono-label rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] project-category-pill"
                          style={{
                            borderColor: `${project.accentColor}55`,
                            backgroundColor: `${project.accentColor}1c`,
                            color: "#f8efe4",
                          }}
                        >
                          {project.category}
                        </span>
                        <span className="font-mono-label text-[11px] text-[#7f87a3]">
                          {project.typeLabel}
                        </span>
                      </div>

                      <span
                        className="font-display text-2xl font-light tracking-tight"
                        style={{ color: `${project.accentColor}cc` }}
                      >
                        {project.index}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-[-0.025em] leading-tight text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#c9cee0]">
                          {project.subtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        aria-label={`Open details for ${project.title}`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#e5e9f5] transition-all duration-300 group-hover:border-[#C98BAF]/60 group-hover:bg-[#C98BAF]/15 group-hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center gap-2 font-mono-label text-[11px] text-[#929ab5]">
                      <Calendar className="h-3.5 w-3.5 text-[#C98BAF]" />
                      <span>{project.period}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#abb3cb]">
                      {project.summary}
                    </p>

                    {/* Rounded pill stack chips */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack
                        .slice(0, isHeroCard ? 11 : 6)
                        .map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.045] px-2.5 py-1 text-[11px] font-medium text-[#dde2f0]"
                          >
                            {tech}
                          </span>
                        ))}
                      {project.stack.length > (isHeroCard ? 11 : 6) && (
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#98a1bc]">
                          +{project.stack.length - (isHeroCard ? 11 : 6)}
                        </span>
                      )}
                    </div>

                    {/* Footer row */}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-white/[0.08]">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C98BAF] transition hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub Repo
                        </a>
                      ) : (
                        <span className="font-mono-label text-[10px] text-[#7f87a3]">
                          {project.githubTodo}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#d5daeb] transition-colors hover:text-[#C98BAF] group-hover:text-[#C98BAF]"
                      >
                        Inspect →
                      </button>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
