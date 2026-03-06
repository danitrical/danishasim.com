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
  "w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition";
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";
const publicEmail = "m.danishasim2000@gmail.com";

type SubmitStatus = "idle" | "sending" | "success" | "error";

export default function ContactSection() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) {
      return;
    }

    if (!accessKey) {
      setStatus("error");
      setStatusMessage(
        "Missing Web3Forms access key. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to .env."
      );
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    const name = String(data.get("name") ?? "").trim();
    const subject = name
      ? `New message from ${name}`
      : "New message from portfolio site";

    data.set("access_key", accessKey);
    data.set("subject", subject);
    data.set("from_name", "Danish Asim Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await response.json();

      if (response.ok && result?.success) {
        setStatus("success");
        setStatusMessage("Thanks! Pleasure to hear from you. Will Get Back Soon");
        form.reset();
      } else {
        setStatus("error");
        setStatusMessage(
          result?.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      setStatus("error");
      setStatusMessage("Network error. Please try again in a moment.");
    }
  };

  return (
    <section id="contact">
      <Container className={`flex flex-col ${widget_gap}`}>
        <Reveal>
          <Heading size="h3" className="text-white text-center">
            Contact
          </Heading>
          <Text size="base" color="muted" className="mt-2 text-center">
            Tell me about your project, timeline, or role. I will reply within 24
            hours.
          </Text>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <GlassCard className="p-6 sm:p-8">
              <Heading size="h5" className="text-white mb-4">
                Let&apos;s build something reliable
              </Heading>
              <Text color="muted" format="relaxed">
                Share a few details and I will respond with next steps, timelines,
                and any questions needed to scope the work.
              </Text>

              <div className="mt-6 space-y-4">
                <div>
                  <Text size="sm" color="muted" format="uppercase">
                    Email
                  </Text>
                  <a
                    href={`mailto:${publicEmail}`}
                    className="text-white hover:text-gray-200 transition"
                  >
                    {publicEmail}
                  </a>
                </div>
                <div>
                  <Text size="sm" color="muted" format="uppercase">
                    Phone
                  </Text>
                  <a
                    href={`tel:${phone}`}
                    className="text-white hover:text-gray-200 transition"
                  >
                    {phone}
                  </a>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="botcheck" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm text-gray-300">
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
                  <label className="flex flex-col gap-2 text-sm text-gray-300">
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

                <label className="flex flex-col gap-2 text-sm text-gray-300">
                  Company
                  <input
                    className={inputBase}
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="Company or team"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm text-gray-300">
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
                  className="
                    w-full
                    inline-flex items-center justify-center gap-2
                    px-6 py-3
                    rounded-full
                    bg-white/15 backdrop-blur-lg
                    border border-white/20
                    text-white font-medium
                    shadow-lg
                    hover:bg-white/25
                    hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]
                    transition-all duration-300
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  {status === "sending" ? "Sending..." : "Send message"}
                </button>

                <Text size="sm" color="subtle" className="text-center">
                  This form is powered by Web3Forms. No data is stored on the site.
                </Text>

                {statusMessage ? (
                  <Text
                    size="sm"
                    color={status === "success" ? "white" : "muted"}
                    className="text-center"
                  >
                    {statusMessage}
                  </Text>
                ) : null}
              </form>
            </GlassCard>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
