"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import { PORTFOLIO, type SkillCardItem } from "@/data/portfolio";
import { SkillViewport } from "@/three/SkillViewport";
import type { SkillIllustrationKind } from "@/three/SkillIllustrations";

import { SparkleMark } from "@/components/EditorialDetails";

const SKILL_ILLUSTRATION_MAP: Record<string, SkillIllustrationKind> = {
  languages: "code",
  "data-analytics": "analytics",
  "ml-ai": "neural",
  databases: "database",
  "full-stack": "engineering",
  tools: "toolchain",
};

function SkillCategoryCard({
  card,
  index,
  isFlipped,
  onToggleFlip,
}: {
  card: SkillCardItem;
  index: number;
  isFlipped: boolean;
  onToggleFlip: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement | null>(null);

  const kind = SKILL_ILLUSTRATION_MAP[card.id] ?? "code";
  const showBack = isFlipped;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const py = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.x = px;
    pointerRef.current.y = py;
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, delay: index * 0.06 }}
      className="flip-stage h-[380px] sm:h-[400px]"
      data-flipped={showBack ? "true" : "false"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={onToggleFlip}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggleFlip();
          }
        }}
        aria-expanded={showBack}
        aria-label={`${card.title} — ${card.totalCount} skills. Click or press Enter to flip and view skills.`}
        data-cursor="card"
        className="flip-inner block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#22d3ee] rounded-[30px]"
      >
        {/* FRONT: Frosted glass card with topic-specific 3D illustration */}
        <div
          aria-hidden={showBack}
          className={`flip-face crystal-card crystal-crosshair flex flex-col justify-between overflow-hidden rounded-[30px] p-6 sm:p-7 ${
            showBack ? "pointer-events-none" : ""
          }`}
        >
          <div className="relative z-10 flex items-start justify-between">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#264b80]">
              {card.monoLabel}
            </span>
            <span className="font-display text-3xl font-light text-[#0b1f3f]">
              {card.index}
            </span>
          </div>

          {/* Topic-specific procedural 3D illustration */}
          <div className="relative z-10 my-1 h-[190px] w-full">
            <SkillViewport
              kind={kind}
              hovered={isHovered}
              hidden={showBack}
              pointerRef={pointerRef}
            />
          </div>

          <div className="relative z-10 flex items-end justify-between gap-2">
            <div>
              <h3 className="font-display text-2xl font-light tracking-tight text-[#0b1f3f]">
                {card.title}
              </h3>
              <p className="mt-0.5 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[#2c5286]">
                {card.totalCount} skills · click to flip
              </p>
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/75 bg-white/50 text-[#153566] transition-transform duration-300 group-hover:rotate-45">
              <RotateCw className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* BACK: Categorized, independently scrollable skills list (Lenis-safe) */}
        <div
          aria-hidden={!showBack}
          data-lenis-prevent
          style={{ WebkitOverflowScrolling: "touch" }}
          className={`flip-face flip-back clean-scroll crystal-card flex flex-col overflow-hidden rounded-[30px] bg-white/75 ${
            !showBack ? "pointer-events-none" : ""
          }`}
        >
          <div className="shrink-0 flex items-center justify-between border-b border-[#0e2042]/12 px-5 pt-5 pb-2.5 sm:px-6">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#264b80]">
              {card.monoLabel} · {card.totalCount}
            </span>
            <span className="font-mono-label text-[11px] font-semibold text-[#0e2042]">
              {card.index}
            </span>
          </div>

          <div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            className="clean-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-3.5 sm:px-6 space-y-3.5"
          >
            {card.note && (
              <p className="rounded-xl border border-[#C98BAF]/30 bg-[#F6DCE7]/40 px-3 py-1.5 text-[10px] leading-snug text-[#263650] dark:border-[#C98BAF]/30 dark:bg-[#C98BAF]/12 dark:text-[#e8dceb]">
                {card.note}
              </p>
            )}

            {card.groups.map((group) => (
              <div key={group.label}>
                {card.groups.length > 1 && (
                  <p className="mb-1.5 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#355a8f]">
                    {group.label}
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/85 bg-white/78 px-2.5 py-0.5 text-[11px] font-medium text-[#0c2144] shadow-[0_2px_8px_rgba(14,48,112,0.08)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="shrink-0 border-t border-[#0e2042]/12 px-5 py-2.5 sm:px-6 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#2d5388]">
            {card.totalCount > 12 ? "Scroll list · click to flip back" : "Click to flip back"}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const [flippedId, setFlippedId] = useState<string | null>(null);

  const toggleFlip = (id: string) => {
    setFlippedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="skills" className="relative pt-12 pb-28 sm:pt-16 sm:pb-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/45 px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[#173668] backdrop-blur-md">
              <SparkleMark className="h-2.5 w-2.5 text-[#C98BAF]" />
              02 // skills &amp; stack
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#0c2144]">
              Technical{" "}
              <span className="font-editorial text-lilac-gradient font-normal">
                Capabilities
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#1d3e70]">
            Move over each 3D illustration for subtle interactive tilt, or click any card to flip and inspect every skill inside.
          </p>
        </motion.div>

        {/* 6 Frosted-glass cards sharing ONE WebGL Canvas via drei <View> */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.skillCards.map((card, idx) => (
            <SkillCategoryCard
              key={card.id}
              card={card}
              index={idx}
              isFlipped={flippedId === card.id}
              onToggleFlip={() => toggleFlip(card.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
