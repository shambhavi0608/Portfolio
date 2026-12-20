"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-surface relative border-t border-white/[0.08] py-10 bg-[#05060f] transition-colors duration-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-white">
            {PORTFOLIO.profile.name}
          </p>
          <p className="mt-1 font-mono-label text-[11px] text-[#8d96b0]">
            © {currentYear} · Next.js · Three.js · Tailwind CSS{" "}
            <span className="hidden sm:inline font-editorial text-[13px] text-[#C98BAF]">
              — crafted with care
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PORTFOLIO.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#cbd5e1] transition hover:border-[#C98BAF]/50 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          {PORTFOLIO.profile.linkedin && (
            <a
              href={PORTFOLIO.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#cbd5e1] transition hover:border-[#78B7E8]/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          <a
            href={`mailto:${PORTFOLIO.profile.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#cbd5e1] transition hover:border-[#B9A4E8]/50 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-xs font-medium text-[#cbd5e1] transition hover:border-[#C98BAF]/50 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
