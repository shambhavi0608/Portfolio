"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PORTFOLIO, type HighlightCard } from "@/data/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { AchievementViewport } from "@/three/AchievementViewport";
import type { AchievementIllustrationKind } from "@/three/AchievementIllustrations";
import { SparkleMark } from "@/components/EditorialDetails";

const ACHIEVEMENT_KIND_MAP: Record<string, AchievementIllustrationKind> = {
  cgpa: "academic",
  projects: "builds",
  certifications: "credentials",
  mentored: "mentorship",
};

function AchievementHighlightCard({
  card,
  index,
}: {
  card: HighlightCard;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const cardRef = useRef<HTMLElement | null>(null);

  const kind = ACHIEVEMENT_KIND_MAP[card.id] ?? "academic";

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handleMouseLeave = () => {
    setHovered(false);
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.58, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="crystal-card crystal-crosshair flex h-[328px] sm:h-[344px] flex-col justify-between overflow-hidden rounded-[28px] p-6"
    >
      {/* Prominent metric header — stays unmistakably primary */}
      <div className="relative z-20 flex items-baseline justify-between gap-2">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#264b80]">
          {card.monoLabel}
        </span>
        <span className="font-display tabular-nums text-[2.35rem] sm:text-[2.65rem] font-medium leading-none tracking-[-0.03em] text-[#0b1f3f]">
          {card.value}
        </span>
      </div>

      {/* Topic-specific 3D illustration sized calmly below metric */}
      <div className="relative z-10 my-1 h-[158px] w-full">
        <AchievementViewport
          kind={kind}
          hovered={hovered}
          pointerRef={pointerRef}
        />
      </div>

      {/* Crisp bottom title & sublabel */}
      <div className="relative z-20 pt-1">
        <h3 className="font-display text-lg sm:text-[1.22rem] font-medium leading-snug tracking-[-0.015em] text-[#0b1f3f]">
          {card.title}
        </h3>
        <p className="mt-1 font-mono-label text-[10px] tracking-[0.06em] text-[#294c7e]">
          {card.sublabel}
        </p>
      </div>
    </motion.article>
  );
}

function AboutPortraitCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { isTouch, prefersReducedMotion } = useDeviceCapabilities();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 20 });
  const sy = useSpring(my, { stiffness: 140, damping: 20 });

  // Gentle 3D tilt on hover (max 5 degrees — calm and elegant)
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);

  const interactive = !isTouch && !prefersReducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
      className="flex flex-col items-center lg:col-span-5"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: "1100px" }}
        className="relative w-full max-w-[420px] lg:max-w-none"
      >
        {/* Soft lilac/cyan glow behind the card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-[36px] opacity-55 blur-[28px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(139,123,255,0.45) 0%, rgba(34,211,238,0.4) 100%)",
          }}
        />

        <motion.div
          style={interactive ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
          className="relative"
        >
          {/* Thin animated gradient ring around the rounded glass frame */}
          <div className="portrait-ring relative rounded-[29px] p-[1.5px] shadow-[0_24px_56px_-22px_rgba(14,48,112,0.34)]">
            {/* Rounded glass card frame (thin 1px white/40 border, clean light background) */}
            <div className="overflow-hidden rounded-[28px] border border-white/40 bg-gradient-to-b from-[#f4f8ff] to-white p-2.5 backdrop-blur-xl">
              {/* Unmodified original 1024x940 photo rendered cleanly with next/image (zero filters, zero overlays, zero masks, natural 1.09:1 proportions) */}
              <div className="relative aspect-[1024/940] w-full overflow-hidden rounded-[20px] bg-white">
                <Image
                  src={PORTFOLIO.profile.photo}
                  alt="Portrait of Shambhavi Trivedi"
                  width={1024}
                  height={940}
                  priority
                  quality={95}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 420px, 460px"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Separate glass pill BELOW the photo frame (never over face or blazer) */}
          <div className="relative z-10 mt-3.5 flex items-center justify-between gap-3 rounded-full border border-white/75 bg-white/78 px-4 py-2.5 shadow-[0_14px_34px_-14px_rgba(14,48,112,0.28)] backdrop-blur-xl dark:border-white/50">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold leading-tight text-[#0c2144]">
                {PORTFOLIO.profile.name}
              </p>
              <p className="truncate font-mono-label text-[10px] tracking-[0.06em] text-[#264b80]">
                B.Tech CSE · SRM IST
              </p>
            </div>
            <span
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#22d3ee]/35 bg-[#22d3ee]/12 px-2.5 py-1 font-mono-label text-[9px] font-medium uppercase tracking-[0.1em] text-[#0e5a72] dark:border-[#22d3ee]/45 dark:bg-[#22d3ee]/15 dark:text-[#b8f4ff]"
              title="Available for opportunities"
            >
              <span className="h-2 w-2 rounded-full bg-[#22d3ee] shadow-[0_0_8px_#22d3ee]" />
              Available
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative pt-24 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center mb-14">
          {/* Option A: Clean, crisp, unmodified original portrait card */}
          <AboutPortraitCard />

          {/* Heading & Bio */}
          <div className="flex flex-col justify-center gap-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.05 }}
            >
              <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/45 px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[#173668] backdrop-blur-md">
                <SparkleMark className="h-2.5 w-2.5 text-[#C98BAF]" />
                {PORTFOLIO.about.eyebrow}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.1] text-[#0c2144]">
                Grounded in fundamentals. Built for{" "}
                <span className="font-editorial text-lilac-gradient font-normal">
                  production.
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="crystal-card rounded-3xl p-6 sm:p-8"
            >
              <p className="text-sm sm:text-base leading-relaxed text-[#14305c]">
                {PORTFOLIO.about.bio}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Java & OOP", "Full-Stack Web", "SQL & Analytics", "Spring Boot", "AI & NLP", "Open Source"].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/80 bg-white/55 px-3 py-1 font-mono-label text-[10px] font-medium uppercase tracking-[0.08em] text-[#153566]"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Verified Education & Spoken Languages strip (matches resume.pdf) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.6 }}
          className="crystal-card mb-12 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#264b80]">
                Education
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {PORTFOLIO.about.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-2xl border border-white/75 bg-white/50 p-4 backdrop-blur-md"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.1em] text-[#2c5286]">
                        {edu.duration}
                      </span>
                      <span className="font-mono-label text-[11px] font-semibold text-[#0c2144]">
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-sm sm:text-[15px] font-semibold leading-snug text-[#0b1f3f]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-xs text-[#264b80]">
                      {edu.institution}
                      {edu.location ? ` · ${edu.location}` : ""}
                    </p>
                    {edu.details && (
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[#2c5286]">
                        {edu.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-64 lg:border-l lg:border-[#0e2042]/12 lg:pl-6">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#264b80]">
                Languages
              </p>
              <ul className="mt-4 space-y-2.5">
                {PORTFOLIO.about.spokenLanguages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-baseline justify-between gap-3 rounded-xl border border-white/70 bg-white/45 px-3.5 py-2"
                  >
                    <span className="font-display text-sm font-medium text-[#0b1f3f]">
                      {lang.name}
                    </span>
                    <span className="font-mono-label text-[10px] text-[#2c5286]">
                      {lang.proficiency}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Editorial frosted-glass achievement cards with topic-specific 3D illustrations */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO.about.highlights.map((card, idx) => (
            <AchievementHighlightCard key={card.id} card={card} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
