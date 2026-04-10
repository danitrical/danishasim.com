import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import SocialLinks from "@/components/ui/SocialLinks";
import GreetingRotator from "@/components/ui/GreetingRotator";
import HireMeButton from "@/components/ui/HireMeButton";
import DownloadResumeButton from "@/components/ui/DownloadResume";
import Image from "next/image";
import { social } from "@/data/social";
import Text from "@/components/ui/Text";
import Reveal from "@/components/ui/Reveal";
import MarvelWidget from "@/components/ui/MarvelWidget";

const stats = [
  { value: "4+",   label: "Years Experience" },
  { value: "5M+",  label: "Users Served" },
  { value: "40%",  label: "Revenue Growth" },
  { value: "80%",  label: "Faster Detection" },
];

export default function HeroIntro() {
  return (
    <section className="relative w-full overflow-hidden">

      {/* ── Ambient glow blobs ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-0 h-[500px] w-[500px] rounded-full opacity-[0.07] blur-[100px]"
        style={{ background: "radial-gradient(circle, #c8a96e, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -left-24 h-[400px] w-[400px] rounded-full opacity-[0.05] blur-[90px]"
        style={{ background: "radial-gradient(circle, #5040b4, transparent 70%)" }}
      />

      {/* ── Marvel widget ── */}
      <Container className="max-w-full sm:max-w-5xl mx-auto pt-6 flex justify-center">
        <MarvelWidget />
      </Container>

      {/* ── Main hero row ── */}
      <Container className="flex flex-col items-center gap-10 md:flex-row md:items-center md:justify-between max-w-full sm:max-w-5xl mx-auto pt-4 pb-10">

        {/* LEFT — text content */}
        <Reveal className="order-2 md:order-1 w-full text-center md:text-left">

          <GreetingRotator className="mb-4" />

          {/* availability badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 mb-3">
            <span
              className="relative flex h-1.5 w-1.5"
              aria-hidden
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            Available for Opportunities
          </div>

          <Heading size="h3" className="mt-2 !leading-[1.08] tracking-tight">
            Danish Asim
          </Heading>

          <Text
            color="muted"
            format="relaxed"
            size="lg"
            className="mt-4 wrap-break-words max-w-xl mx-auto md:mx-0 !text-white/50"
          >
            Software Engineer Who Measures Success in{" "}
            <span className="text-white/80">Milliseconds</span>,{" "}
            <span className="text-white/80">Uptime</span>, and{" "}
            <span className="text-white/80">Revenue</span>.
            4+ years building high-scale systems across e-commerce, logistics, and cybersecurity.
          </Text>

          <div className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <HireMeButton />
            <DownloadResumeButton />
          </div>

          <section className="mt-6">
            <SocialLinks links={social} className="justify-center md:justify-start" />
          </section>
        </Reveal>

        {/* RIGHT — profile card */}
        <Reveal
          className="order-1 md:order-2 mx-auto md:mx-0 w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] shrink-0"
          delay={120}
        >
          <div className="relative w-full rounded-3xl overflow-hidden border border-white/[0.07] shadow-2xl">

            {/* corner accent marks */}
            {["top-4 left-4 border-t border-l", "top-4 right-4 border-t border-r",
              "bottom-4 left-4 border-b border-l", "bottom-4 right-4 border-b border-r"].map((pos, i) => (
              <span
                key={i}
                aria-hidden
                className={`absolute w-4 h-4 rounded-sm border-white/20 z-10 ${pos}`}
              />
            ))}

            {/* photo */}
            <Image
              src="/danish-1.webp"
              alt="Danish Asim"
              width={375}
              height={375}
              className="w-full h-auto object-cover block"
            />

            {/* bottom badge overlay — mirrors the reference */}
            <div
              className="absolute bottom-0 left-0 right-0 mx-4 mb-4 rounded-2xl border border-white/[0.08] px-4 py-3 flex items-center justify-between gap-3 z-10"
              style={{
                background: "rgba(8, 8, 8, 0.82)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              <div>
                <p className="text-sm font-medium text-white leading-snug">Danish Asim</p>
                <p className="text-[11px] text-white/40 mt-0.5 leading-snug">
                  Full-Stack · Cloud · ML Integrations
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="relative flex h-1.5 w-1.5" aria-hidden>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                </span>
                <span className="text-[11px] text-emerald-400 font-medium">Open</span>
              </div>
            </div>
          </div>
        </Reveal>

      </Container>

      {/* ── Stats bar ── */}
      <Reveal delay={200}>
        <Container className="max-w-full sm:max-w-5xl mx-auto">
          <div className="border-t border-white/[0.07] py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-0">
            {stats.map(({ value, label }, i) => (
              <div
                key={label}
                className={`flex flex-col items-center gap-1.5 relative
                  ${i < stats.length - 1 ? "sm:after:absolute sm:after:right-0 sm:after:top-[20%] sm:after:bottom-[20%] sm:after:w-px sm:after:bg-white/[0.07]" : ""}
                `}
              >
                <span className="text-3xl font-bold text-white tracking-tight leading-none">
                  {value}
                </span>
                <span className="text-xs text-white/40 font-light tracking-wide text-center">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </Reveal>

    </section>
  );
}