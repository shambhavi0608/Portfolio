"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck, ExternalLink, Sparkles, Trophy } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export function CredentialsSection() {
  return (
    <section id="credentials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mb-12"
        >
          <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#C98BAF]/35 bg-[#C98BAF]/10 px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[#ffd1ef]">
            05 // recognition
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-white">
            Certifications &{" "}
            <span className="font-editorial text-lilac-gradient font-normal">
              Achievements
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Certifications */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#9fa8c2]">
              <BadgeCheck className="h-4 w-4 text-[#C98BAF]" />
              Certifications ({PORTFOLIO.certifications.length})
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PORTFOLIO.certifications.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="dark-glass dark-glass-amber-hover flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono-label text-[11px] text-[#C98BAF]">
                        {cert.date}
                        {cert.validUntil ? ` – ${cert.validUntil}` : ""}
                      </span>
                      {(cert.badge || cert.score) && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#C98BAF]/40 bg-[#C98BAF]/12 px-2 py-0.5 font-mono-label text-[10px] font-semibold uppercase tracking-wide text-[#ffd1ef]">
                          <Sparkles className="h-2.5 w-2.5" />
                          {[cert.badge, cert.score].filter(Boolean).join(" · ")}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-medium leading-snug text-white">
                      {cert.title}
                    </h3>
                    {cert.detail && (
                      <p className="mt-2 text-xs leading-relaxed text-[#b7bfd6]">
                        {cert.detail}
                      </p>
                    )}
                    {cert.skills && cert.skills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-[#d3d9eb]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-3.5 flex flex-col gap-1.5 border-t border-white/[0.08] pt-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-[#9fa8c2]">{cert.issuer}</p>
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono-label text-[10px] font-medium text-[#C98BAF] transition hover:text-white"
                        >
                          Verify
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    {cert.credentialId && (
                      <p className="font-mono-label text-[10px] text-[#838ca8]">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#9fa8c2]">
              <Trophy className="h-4 w-4 text-[#C98BAF]" />
              Achievements ({PORTFOLIO.achievements.length})
            </div>

            <div className="space-y-4">
              {PORTFOLIO.achievements.map((ach, idx) => (
                <motion.article
                  key={ach.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.09 }}
                  className="dark-glass dark-glass-amber-hover relative overflow-hidden rounded-[26px] p-6"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-25 blur-[48px]"
                    style={{
                      backgroundColor: idx === 0 ? "#C98BAF" : "#C98BAF",
                    }}
                  />
                  <div className="relative z-10 flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border"
                      style={{
                        borderColor:
                          idx === 0
                            ? "rgba(201,139,175,0.45)"
                            : "rgba(201,139,175,0.45)",
                        backgroundColor:
                          idx === 0
                            ? "rgba(201,139,175,0.14)"
                            : "rgba(201,139,175,0.14)",
                      }}
                    >
                      {idx === 0 ? (
                        <Trophy className="h-5 w-5 text-[#C98BAF]" />
                      ) : (
                        <Award className="h-5 w-5 text-[#C98BAF]" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-label text-[11px] text-[#C98BAF]">
                          {ach.date}
                        </span>
                        {ach.category && (
                          <span className="rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 font-mono-label text-[10px] text-[#b7bfd6]">
                            {ach.category}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {ach.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#d3d9eb]">
                        {ach.organization}
                      </p>
                      {ach.detail && (
                        <p className="mt-2 text-sm text-[#9fa8c2]">
                          {ach.detail}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
