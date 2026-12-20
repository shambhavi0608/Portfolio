"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { CrystalViewport } from "@/three/CrystalViewport";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

export function ContactSection() {
  const { mounted, isDesktop } = useDeviceCapabilities();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "submitting" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Honeypot check (bots fill hidden fields)
    if (honeypot.trim()) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setErrorMsg("Please enter your name (at least 2 characters).");
      setStatus("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    if (cleanMessage.length < 10) {
      setErrorMsg("Please enter a message (at least 10 characters).");
      setStatus("error");
      return;
    }

    if (PORTFOLIO.profile.formspreeEndpoint) {
      setStatus("submitting");
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 10000);
      try {
        const res = await fetch(PORTFOLIO.profile.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            message: cleanMessage,
          }),
          signal: controller.signal,
        });
        window.clearTimeout(timeout);
        if (!res.ok) throw new Error("Submission failed");
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } catch {
        window.clearTimeout(timeout);
        setErrorMsg(
          `Message could not be sent right now. Please email ${PORTFOLIO.profile.email} directly.`
        );
        setStatus("error");
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`
    );
    window.location.href = `mailto:${PORTFOLIO.profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative py-24 sm:py-36 overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-[480px] w-[580px] -translate-x-1/2 rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(201,139,175,0.16) 0%, rgba(185,164,232,0.14) 50%, transparent 78%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-8"
          >
            <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#C98BAF]/35 bg-[#C98BAF]/10 px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[#ffd7a3]">
              06 // contact
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.08] text-white">
              Let&apos;s build something{" "}
              <span className="font-editorial text-amber-gradient font-normal">
                unforgettable.
              </span>
            </h2>
          </motion.div>

          {/* Small floating glass crystal object via shared <View> (unmounted below lg so it never measures 0x0) */}
          {mounted && isDesktop && (
            <div className="lg:col-span-4 h-[190px]">
              <CrystalViewport shape="prism" tint="#C98BAF" darkSurface />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="dark-glass flex flex-col justify-between rounded-[30px] p-7 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-4">
              <p className="text-sm sm:text-base leading-relaxed text-[#abb3cb]">
                Open to full-stack engineering roles, analytics collaborations, and open-source conversations.
              </p>

              <a
                href={`mailto:${PORTFOLIO.profile.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-[#C98BAF]/45 hover:bg-white/[0.06]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C98BAF]/15 text-[#C98BAF]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#929ab5]">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-white group-hover:text-[#ffd7a3] transition-colors">
                    {PORTFOLIO.profile.email}
                  </p>
                </div>
              </a>

              <a
                href={PORTFOLIO.profile.phoneHref}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-[#B9A4E8]/45 hover:bg-white/[0.06]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B9A4E8]/15 text-[#b7abff]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#929ab5]">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-[#c8bfff] transition-colors">
                    {PORTFOLIO.profile.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C98BAF]/15 text-[#C98BAF]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#929ab5]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-white">
                    {PORTFOLIO.profile.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <a
                href={PORTFOLIO.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#C98BAF]/50 hover:bg-white/10"
              >
                <Github className="h-4 w-4 text-[#C98BAF]" />
                GitHub
              </a>

              {PORTFOLIO.profile.linkedin ? (
                <a
                  href={PORTFOLIO.profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#B9A4E8]/50 hover:bg-white/10"
                >
                  <Linkedin className="h-4 w-4 text-[#B9A4E8]" />
                  LinkedIn
                </a>
              ) : (
                <span
                  title={PORTFOLIO.profile.linkedinTodo}
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 bg-white/[0.02] px-4 py-2 text-xs font-medium text-[#929ab5]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn (TODO)
                </span>
              )}

              <a
                href={PORTFOLIO.profile.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-full border border-[#B9A4E8]/40 bg-[#B9A4E8]/15 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#C98BAF]/60 hover:bg-[#C98BAF]/15"
              >
                <Download className="h-4 w-4 text-[#78B7E8]" />
                Resume
              </a>
            </div>
          </motion.div>

          {/* Glass Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="dark-glass rounded-[30px] p-7 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden honeypot field for spam protection */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="sr-only"
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[#9fa8c2]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-[#6f7791] transition focus:border-[#C98BAF]/70 focus:bg-white/[0.07] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[#9fa8c2]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-[#6f7791] transition focus:border-[#C98BAF]/70 focus:bg-white/[0.07] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[#9fa8c2]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-[#6f7791] transition focus:border-[#C98BAF]/70 focus:bg-white/[0.07] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="keep-white inline-flex shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C98BAF] via-[#B9A4E8] to-[#78B7E8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_34px_-10px_rgba(201,139,175,0.55)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(185,164,232,0.55)] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>

                <span className="font-mono-label text-[10px] text-[#838ca8]">
                  {PORTFOLIO.profile.formspreeEndpoint
                    ? "Direct form submission enabled."
                    : "Opens your email client with a pre-filled draft."}
                </span>
              </div>

              {status === "sent" && (
                <p className="flex items-center gap-2 rounded-2xl border border-[#C98BAF]/35 bg-[#C98BAF]/10 px-4 py-2.5 text-xs font-medium text-[#ffe3bc]">
                  <CheckCircle2 className="h-4 w-4 text-[#C98BAF]" />
                  {PORTFOLIO.profile.formspreeEndpoint
                    ? "Message sent! Thanks for reaching out."
                    : "Your email client should open shortly with your draft message."}
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-2xl border border-[#C98BAF]/40 bg-[#C98BAF]/12 px-4 py-2.5 text-xs font-medium text-[#ffd1ef]"
                >
                  {errorMsg ||
                    `Something went wrong. Please email ${PORTFOLIO.profile.email} directly.`}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
