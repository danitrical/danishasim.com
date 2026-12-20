"use client";

import { FormEvent, useState } from "react";
import Section from "@/components/layout/Section";
import { phone } from "@/data/personal";

const inputBase =
  "w-full rounded-lg bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-white/35 focus:outline-none focus:border-accent text-sm";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";
const publicEmail = "danitrical@outlook.com";

type SubmitStatus = "idle" | "sending" | "success" | "error";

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
    <Section id="contact" title="Get in touch">
      <p className="mb-4 text-white/60">Tell me about your role or project. I&apos;ll reply within 24 hours.</p>
      <p className="mb-8 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
        <a href={`mailto:${publicEmail}`} className="hover:underline">{publicEmail}</a>
        <a href={`tel:${phone}`} className="hover:underline">{phone}</a>
        <a href={`https://wa.me/${phone.replace("+", "")}`} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp ↗</a>
      </p>
              <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-4">
                <input type="hidden" name="botcheck" />

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-sm text-white/60">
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
                  <label className="flex flex-col gap-1.5 text-sm text-white/60">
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

                <label className="flex flex-col gap-1.5 text-sm text-white/60">
                  Company
                  <input
                    className={inputBase}
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="Company or team (optional)"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm text-white/60">
                  Message
                  <textarea
                    className={`${inputBase} min-h-[140px] resize-none`}
                    name="message"
                    placeholder="What would you like to build?"
                    required
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="self-start rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black hover:bg-white/85 disabled:opacity-50"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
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

              </form>
    </Section>
  );
}
