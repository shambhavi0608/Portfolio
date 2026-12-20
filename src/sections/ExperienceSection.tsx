"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, MapPin } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline-track",
              start: "top 82%",
              end: "bottom 68%",
              scrub: 0.5,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>(".timeline-card");
      cards.forEach((card, idx) => {
        const fromLeft = idx % 2 === 0;
        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: fromLeft ? -32 : 32,
            rotateY: fromLeft ? 8 : -8,
          },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true,
            },
          }
        );
      });

      const dots = gsap.utils.toArray<HTMLElement>(".timeline-dot");
      dots.forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.6, opacity: 0.45 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: dot,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#B9A4E8]/35 bg-[#B9A4E8]/10 px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[#cfc9ff]">
            04 // experience
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-white">
            Experience &{" "}
            <span className="font-editorial text-amber-gradient font-normal">
              Leadership
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#9fa8c2]">
            Internships, open-source contributions, and campus mentorship roles across development and design.
          </p>
        </div>

        <div className="timeline-track perspective-1400 relative mx-auto max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 md:left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-white/10"
          />
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 md:left-1/2 w-[2px] -translate-x-1/2 origin-top rounded-full"
            style={{
              background:
                "linear-gradient(180deg, #C98BAF 0%, #B9A4E8 52%, #78B7E8 100%)",
              boxShadow: "0 0 14px rgba(201, 139, 175, 0.45)",
              transform: prefersReducedMotion ? "scaleY(1)" : undefined,
            }}
          />

          <div className="space-y-10 sm:space-y-12">
            {PORTFOLIO.experience.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
                >
                  <div
                    aria-hidden="true"
                    className="timeline-dot absolute top-6 left-5 md:left-1/2 z-10 -translate-x-1/2 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-[#07070d]"
                    style={{
                      borderColor: item.accentColor,
                      boxShadow: `0 0 18px ${item.accentColor}99`,
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.accentColor }}
                    />
                  </div>

                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-6"
                        : "md:col-start-2 md:pl-6"
                    }`}
                  >
                    <article
                      className="timeline-card dark-glass dark-glass-amber-hover rounded-[26px] p-6"
                      style={{ borderColor: `${item.accentColor}30` }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-label text-[11px] text-[#929ab5]">
                        <span className="inline-flex items-center gap-1.5 text-[#ffd7a3]">
                          <Calendar className="h-3.5 w-3.5 text-[#C98BAF]" />
                          {item.period}
                        </span>
                        {item.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-[#C98BAF]" />
                            {item.location}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-lg sm:text-xl font-semibold text-white">
                        {item.role}
                      </h3>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2">
                        <p
                          className="text-sm font-medium"
                          style={{ color: item.accentColor }}
                        >
                          {item.organization}
                        </p>
                        {item.employmentType && (
                          <span className="rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 font-mono-label text-[10px] text-[#b7bfd6]">
                            {item.employmentType}
                          </span>
                        )}
                      </div>

                      {item.bullets && item.bullets.length > 0 ? (
                        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#b7bfd6]">
                          {item.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: item.accentColor }}
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 text-sm leading-relaxed text-[#b7bfd6]">
                          {item.description}
                        </p>
                      )}

                      {item.tools && item.tools.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#d3d9eb]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
