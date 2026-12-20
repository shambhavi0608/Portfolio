"use client";

import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  const isLightSurface = theme === "light";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = ["hero", ...PORTFOLIO.nav.map((item) => item.href.slice(1))];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.08, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-full px-4 sm:px-5 py-2.5 transition-all duration-300 ${
            scrolled
              ? isLightSurface
                ? "border border-white/75 bg-white/65 shadow-[0_14px_40px_-20px_rgba(15,48,108,0.22)] backdrop-blur-xl"
                : "border border-white/12 bg-[#0a0916]/72 shadow-[0_14px_40px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* Logo left */}
          <a
            href="#hero"
            className={`group flex items-center gap-2.5 font-display text-sm sm:text-base font-semibold tracking-tight transition-colors ${
              isLightSurface ? "text-[#0e2042]" : "text-white"
            }`}
            aria-label={`${PORTFOLIO.profile.name} — Back to top`}
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold transition-transform duration-300 group-hover:scale-105 ${
                isLightSurface
                  ? "border-[#0e2042]/15 bg-gradient-to-br from-[#B9A4E8] to-[#4aa3f5] text-white"
                  : "border-white/20 bg-gradient-to-br from-[#B9A4E8]/40 via-[#78B7E8]/25 to-[#C98BAF]/30 text-white shadow-[0_0_20px_rgba(185,164,232,0.4)]"
              }`}
            >
              {PORTFOLIO.profile.initials}
            </span>
            <span className="hidden sm:inline">
              {PORTFOLIO.profile.firstName}
              <span className={isLightSurface ? "text-[#5b4ce0]" : "text-[#B9A4E8]"}>.</span>
            </span>
          </a>

          {/* Links center (lg+ only so 768px tablets never clip Resume!) */}
          <ul className="hidden lg:flex items-center gap-1">
            {PORTFOLIO.nav.map((item) => {
              const id = item.href.slice(1);
              const isActive = activeId === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                      isLightSurface
                        ? isActive
                          ? "text-[#0e2042]"
                          : "text-[#2c4a76] hover:text-[#0e2042]"
                        : isActive
                        ? "text-white"
                        : "text-[#a6aec6] hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className={`absolute inset-0 -z-10 rounded-full border ${
                          isLightSurface
                            ? "border-[#263650]/12 bg-[#F6DCE7]/72"
                            : "border-[#C98BAF]/30 bg-[#C98BAF]/16"
                        }`}
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right actions: Theme Toggle + Pill CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                isLightSurface
                  ? "border-[#0e2042]/15 bg-white/70 text-[#0e2042] hover:bg-white"
                  : "border-white/15 bg-white/[0.06] text-[#ffe4b5] hover:border-[#C98BAF]/50 hover:bg-white/[0.12]"
              }`}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4 text-[#5b4ce0]" />
              )}
            </button>

            <a
              href={PORTFOLIO.profile.resumePath}
              download
              className={`hidden lg:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                isLightSurface
                  ? "bg-[#263650] text-[#FFF8FA] hover:bg-[#3a4f74]"
                  : "bg-gradient-to-r from-[#B9A4E8] to-[#C98BAF] text-white shadow-[0_8px_22px_-8px_rgba(201,139,175,0.55)] hover:opacity-95"
              }`}
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border ${
                isLightSurface
                  ? "border-[#0e2042]/15 bg-white/70 text-[#0e2042]"
                  : "border-white/15 bg-white/[0.06] text-white"
              }`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className={`mt-2 rounded-3xl p-3 lg:hidden backdrop-blur-xl border ${
                isLightSurface
                  ? "border-white/80 bg-white/88 text-[#0e2042]"
                  : "border-white/12 bg-[#0b0a1a]/92 text-white"
              }`}
            >
              <ul className="flex flex-col gap-1">
                {PORTFOLIO.nav.map((item) => {
                  const isActive = activeId === item.href.slice(1);
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isLightSurface
                            ? isActive
                              ? "bg-[#4aa3f5]/20 text-[#0e2042]"
                              : "text-[#2c4a76] hover:bg-white/70"
                            : isActive
                            ? "bg-white/12 text-white"
                            : "text-[#b0b8cf] hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
                <li
                  className={`pt-2 mt-1 border-t ${
                    isLightSurface ? "border-[#0e2042]/10" : "border-white/10"
                  }`}
                >
                  <a
                    href={PORTFOLIO.profile.resumePath}
                    download
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B9A4E8] to-[#C98BAF] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
