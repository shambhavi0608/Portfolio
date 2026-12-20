"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { SparkleMark } from "@/components/EditorialDetails";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { CanvasErrorBoundary } from "@/components/CanvasErrorBoundary";

const HeroDeveloperStudio = dynamic(
  () => import("@/three/HeroDeveloperStudio"),
  {
    ssr: false,
    loading: () => <HeroStudioFallback />,
  }
);

function HeroStudioFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div className="h-56 w-72 sm:h-64 sm:w-80 rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#2b2136]/60 via-[#3a2b4a]/45 to-[#c98baf]/25 backdrop-blur-xl shadow-[0_24px_80px_-20px_rgba(201,139,175,0.35)] md:translate-x-[34%]" />
    </div>
  );
}

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.78,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const { mounted, isMobile, isLowPower, prefersReducedMotion, hasWebGL } =
    useDeviceCapabilities();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRender3D = mounted && hasWebGL && !isLowPower;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-bg relative flex min-h-screen items-center overflow-hidden pt-24 pb-20 transition-colors duration-500"
    >
      {/* Reference A: soft volumetric vertical beam from top centre */}
      <div
        aria-hidden="true"
        className="hero-light-beam pointer-events-none absolute -top-24 left-1/2 z-[1] h-[95vh] w-[920px] -translate-x-1/2"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 z-[1] h-[42vh] w-[180px] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/25 via-[#B9A4E8]/18 to-transparent blur-[48px]"
      />

      {/* Miniature animated 3D female developer studio */}
      <div className="absolute inset-0 z-[2]">
        {shouldRender3D ? (
          <CanvasErrorBoundary fallback={<HeroStudioFallback />}>
            <HeroDeveloperStudio
              isMobile={isMobile}
              isLowPower={isLowPower}
              prefersReducedMotion={prefersReducedMotion}
              inView={inView}
            />
          </CanvasErrorBoundary>
        ) : (
          <HeroStudioFallback />
        )}
      </div>

      {/* Readability scrim: strong centered veil on mobile, left-side fade on desktop */}
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-0 z-[3]"
      />

      {/* Bottom transition fade into Act II sky blue */}
      <div
        aria-hidden="true"
        className="hero-to-sky pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-28"
      />

      {/* Foreground Copy */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="max-w-xl xl:max-w-2xl"
        >
          {/* Mono identity eyebrow with crisp portrait avatar */}
          <motion.div variants={fadeUp} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="hero-eyebrow font-mono-label inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] pl-1.5 pr-4 py-1 text-[11px] uppercase tracking-[0.16em] text-[#dcd7ff] backdrop-blur-md">
              <span className="relative h-7 w-7 overflow-hidden rounded-full ring-1 ring-white/45 bg-white">
                <Image
                  src={PORTFOLIO.profile.photo}
                  alt="Portrait of Shambhavi Trivedi"
                  fill
                  priority
                  quality={95}
                  sizes="56px"
                  className="object-cover object-[center_18%]"
                />
              </span>
              {PORTFOLIO.profile.name}
            </span>
            <span className="hero-location font-mono-label hidden sm:inline text-[11px] tracking-[0.12em] text-[#9ea6c4]">
              {PORTFOLIO.profile.location}
            </span>
          </motion.div>

            <motion.h1
              variants={fadeUp}
              className="hero-title font-display text-4xl sm:text-6xl lg:text-[4.15rem] font-medium tracking-[-0.025em] leading-[1.08] text-white"
            >
              Building intelligent{" "}
              <span className="font-editorial text-lilac-gradient font-normal">
                software,
              </span>
              <br className="hidden sm:block" /> from data to deployment.
            </motion.h1>

          {/* Subtitle / role */}
          <motion.p
            variants={fadeUp}
            className="hero-subtitle mt-5 font-mono-label text-xs sm:text-[13px] tracking-[0.06em] text-[#b9c0de]"
          >
            {PORTFOLIO.profile.title}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="hero-tagline mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-[#a3abc9]"
          >
            {PORTFOLIO.profile.tagline}
          </motion.p>

          {/* Reference A CTAs: lilac gradient pill + ghost button */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#B9A4E8] via-[#C98BAF] to-[#A97CA0] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_38px_-10px_rgba(201,139,175,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-10px_rgba(185,164,232,0.55)]"
            >
              <SparkleMark className="h-3 w-3 opacity-90" />
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <a
              href={PORTFOLIO.profile.resumePath}
              download
              className="hero-ghost-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-[#e7ebff] backdrop-blur-md transition-all duration-300 hover:border-white/35 hover:bg-white/[0.1]"
            >
              <Download className="h-4 w-4 text-[#78B7E8]" />
              Download Resume
            </a>

            <a
              href={PORTFOLIO.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hero-icon-btn inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#dbe2f7] backdrop-blur-md transition-all duration-300 hover:border-[#B9A4E8]/60 hover:text-white"
            >
              <Github className="h-5 w-5" />
            </a>

            {PORTFOLIO.profile.linkedin && (
              <a
                href={PORTFOLIO.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="hero-icon-btn inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#dbe2f7] backdrop-blur-md transition-all duration-300 hover:border-[#78B7E8]/60 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            )}
          </motion.div>

          {/* Subtle editorial annotation */}
          <motion.p
            variants={fadeUp}
            className="hero-tagline mt-10 hidden sm:flex items-center gap-3 font-editorial text-sm text-[#c8bdd4]/85"
          >
            <span className="h-px w-8 bg-gradient-to-r from-[#C98BAF] to-[#B9A4E8]" />
            <span>scroll gently to explore</span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
