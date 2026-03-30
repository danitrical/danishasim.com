"use client";

import { FormEvent, useState } from "react";
import Container from "@/components/layout/Container";
import GlassCard from "@/components/ui/GlassCard";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import Reveal from "@/components/ui/Reveal";
import { phone } from "@/data/personal";
import { widget_gap } from "@/data/style-config";

const inputBase =
  "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-cyan-400/40 focus:border-cyan-400/30 transition-all duration-200 text-sm";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";
const publicEmail = "m.danishasim2000@gmail.com";

type SubmitStatus = "idle" | "sending" | "success" | "error";

const contactDetails = [
  {
    label: "Email",
    value: publicEmail,
    href: `mailto:${publicEmail}`,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="3" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M1 5.5L8 9.5L15 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Phone",
    value: phone,
    href: `tel:${phone}`,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.5 2H3a1 1 0 00-1 1C2 9.627 6.373 14 13 14a1 1 0 001-1v-2.5a1 1 0 00-1-1l-2-.5a1 1 0 00-1 .25l-.75.75a8.1 8.1 0 01-3.25-3.25l.75-.75a1 1 0 00.25-1L6.5 3a1 1 0 00-1-1z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function ContactSection() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) return;

    if (!accessKey) {
      setStatus("error");
      setStatusMessage("Missing Web3Forms access key. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to .env.");
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    const name = String(data.get("name") ?? "").trim();
    data.set("access_key", accessKey);
    data.set("subject", name ? `New message from ${name}` : "New message from portfolio site");
    data.set("from_name", "Danish Asim Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await response.json();

      if (response.ok && result?.success) {
        setStatus("success");
        setStatusMessage("Thanks! I'll get back to you within 24 hours.");
        form.reset();
      } else {
        setStatus("error");
        setStatusMessage(result?.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Network error. Please try again in a moment.");
    }
  };

  return (
    <section id="contact">
      <Container className={`flex flex-col ${widget_gap}`}>

        {/* Header */}
        <Reveal className="text-center">
          <div className="inline-flex items-center justify-center mb-4">
            <span className="inline-block rounded-full bg-cyan-500/15 border border-cyan-300/30 text-cyan-300 text-xs font-semibold tracking-widest uppercase px-4 py-1.5">
              Contact
            </span>
          </div>
          <Heading size="h2" className="text-white leading-tight">
            Let&apos;s work{" "}
            <span className="italic font-normal text-cyan-300">together</span>
          </Heading>
          <Text color="muted" className="mt-3 max-w-md mx-auto">
            Tell me about your project, timeline, or role. I'll reply within 24 hours.
          </Text>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">

            {/* Left — info card */}
            <GlassCard
              className="relative p-6 sm:p-8 flex flex-col justify-between gap-8 overflow-hidden"
            >
              {/* Abstract decoration */}
              <div className="pointer-events-none absolute inset-0">
                <div
                  className="absolute -top-10 -right-10 w-44 h-44 rounded-full opacity-[0.07]"
                  style={{ background: "radial-gradient(circle, #22d3ee, transparent 70%)" }}
                />
                <svg
                  className="absolute bottom-4 right-4 opacity-[0.08]"
                  width="100" height="100" viewBox="0 0 100 100"
                  fill="none" xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="100" cy="100" r="44" stroke="#22d3ee" strokeWidth="0.75" />
                  <circle cx="100" cy="100" r="62" stroke="#a78bfa" strokeWidth="0.5" strokeDasharray="3 4" />
                </svg>
                <svg
                  className="absolute top-0 left-0 opacity-[0.05]"
                  width="60" height="60" viewBox="0 0 60 60"
                  fill="none" xmlns="http://www.w3.org/2000/svg"
                >
                  <line x1="0" y1="20" x2="20" y2="0" stroke="white" strokeWidth="0.6" />
                  <line x1="0" y1="36" x2="36" y2="0" stroke="white" strokeWidth="0.6" />
                  <line x1="0" y1="52" x2="52" y2="0" stroke="white" strokeWidth="0.6" />
                </svg>
              </div>

              {/* Top content */}
              <div className="relative">
                {/* Accent line */}
                <div
                  className="mb-5 h-px w-10 rounded-full"
                  style={{ background: "linear-gradient(to right, #22d3ee, #a78bfa)" }}
                />
                <Heading size="h5" className="text-white mb-3">
                  Let&apos;s build something reliable
                </Heading>
                <Text color="muted" format="relaxed" className="text-sm">
                  Share a few details and I&apos;ll respond with next steps, timelines,
                  and any questions needed to scope the work.
                </Text>
              </div>

              {/* Contact details */}
              <div className="relative flex flex-col gap-3">
                {contactDetails.map(({ label, value, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    className="group flex items-center gap-3 p-3 rounded-xl border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.07] hover:border-cyan-400/20 transition-all duration-200"
                  >
                    <span className="shrink-0 w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-400/15 flex items-center justify-center text-cyan-400">
                      {icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">{label}</p>
                      <p className="text-sm text-white truncate group-hover:text-cyan-300 transition-colors duration-200">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </GlassCard>

            {/* Right — form card */}
            <GlassCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input type="hidden" name="botcheck" />

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-xs text-gray-400 uppercase tracking-wider">
                    Full name
                    <input
                      className={inputBase}
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-xs text-gray-400 uppercase tracking-wider">
                    Email
                    <input
                      className={inputBase}
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@email.com"
                      required
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-xs text-gray-400 uppercase tracking-wider">
                  Company
                  <input
                    className={inputBase}
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="Company or team (optional)"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs text-gray-400 uppercase tracking-wider">
                  Message
                  <textarea
                    className={`${inputBase} min-h-[140px] resize-none`}
                    name="message"
                    placeholder="What would you like to build?"
                    required
                  />
                </label>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="
                    group relative w-full inline-flex items-center justify-center gap-2.5
                    overflow-hidden rounded-full px-6 py-3
                    bg-cyan-400/15 border border-cyan-400/30
                    hover:bg-cyan-400/25 hover:border-cyan-400/60
                    hover:shadow-[0_0_28px_rgba(34,211,238,0.25)]
                    text-white text-sm font-semibold tracking-wide
                    transition-all duration-300
                    disabled:cursor-not-allowed disabled:opacity-50
                  "
                >
                  <span
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(34,211,238,0.08), transparent)" }}
                  />
                  <span className="relative">
                    {status === "sending" ? "Sending…" : "Send message"}
                  </span>
                  {status !== "sending" && (
                    <span className="relative text-cyan-300 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" aria-hidden>
                      ↗
                    </span>
                  )}
                </button>

                {/* Status messages */}
                {statusMessage && (
                  <p
                    className={`text-xs text-center px-4 py-2.5 rounded-xl border ${
                      status === "success"
                        ? "text-emerald-300 bg-emerald-500/10 border-emerald-400/20"
                        : "text-rose-300 bg-rose-500/10 border-rose-400/20"
                    }`}
                  >
                    {statusMessage}
                  </p>
                )}

                <p className="text-xs text-gray-600 text-center">
                  Powered by Web3Forms · No data stored on site
                </p>
              </form>
            </GlassCard>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}