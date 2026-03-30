import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Marquee from "@/components/ui/Marquee";
import { widget_gap } from "@/data/style-config";
import Reveal from "@/components/ui/Reveal";
import Image from "next/image";

const certifications = [
  {
    title: "AWS Solutions Architect - Associate",
    issuer: "Amazon Web Services",
    link: "https://www.credly.com/earner/earned/badge/ac66b2f5-9eac-4441-aa05-c632e7b47f9b",
    image: "/creds/badges/aws-certified-solutions-architect-associate.png",
    accent: "#f59e0b",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    link: "https://www.credly.com/badges/7a10b381-8f5c-4119-81c8-fe6f82eb4388/linked_in_profile",
    image: "/creds/badges/cloud_practitioner.png",
    accent: "#f59e0b",
  },
  {
    title: "AWS - Introduction to Generative AI",
    issuer: "Amazon Web Services",
    link: "https://www.credly.com/badges/371ce3b5-dc57-4410-b009-86ce6486d3f4/linked_in_profile",
    image: "/creds/badges/aws-intro-gen-ai.png",
    accent: "#f59e0b",
  },
  {
    title: "Azure AI Fundamentals",
    issuer: "Microsoft",
    link: "https://www.credly.com/badges/4b80ced8-098e-4140-a0d9-c1afdd096648",
    image: "/creds/badges/azure-ai-fundamentals.png",
    accent: "#22d3ee",
  },
];

function CertCard({
  title,
  issuer,
  link,
  image,
  accent,
}: (typeof certifications)[number]) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center gap-4 shrink-0 w-72 sm:w-80 p-4 rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 hover:border-white/20"
      style={{
        background: `radial-gradient(ellipse at top left, ${accent}0d 0%, transparent 60%), rgba(255,255,255,0.03)`,
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-6 right-6 h-px rounded-full"
        style={{
          background: `linear-gradient(to right, transparent, ${accent}70, transparent)`,
        }}
      />

      {/* Abstract corner rings */}
      <svg
        className="pointer-events-none absolute -bottom-4 -right-4 opacity-[0.08] group-hover:opacity-[0.18] transition-opacity duration-500"
        width="72" height="72" viewBox="0 0 72 72"
        fill="none" xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="72" cy="72" r="30" stroke={accent} strokeWidth="0.75" />
        <circle cx="72" cy="72" r="46" stroke={accent} strokeWidth="0.5" strokeDasharray="3 4" />
      </svg>

      {/* Badge image */}
      <div
        className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center border border-white/10"
        style={{ background: `${accent}15` }}
      >
        <Image
          src={image}
          alt={title}
          width={44}
          height={44}
          className="object-contain w-10 h-10"
        />
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1">
        <p className="text-white text-sm font-semibold leading-snug line-clamp-2">
          {title}
        </p>
        <p className="text-xs text-gray-500 mt-1">{issuer}</p>
      </div>

      {/* Arrow icon */}
      <svg
        className="shrink-0 w-4 h-4 text-gray-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
        viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

export default function Certifications() {
  return (
    <section id="certifications">
      <Container className={`flex flex-col ${widget_gap}`}>
        <Reveal className="text-center">
          <div className="inline-flex items-center justify-center mb-4">
            <span className="inline-block rounded-full bg-cyan-500/15 border border-cyan-300/30 text-cyan-300 text-xs font-semibold tracking-widest uppercase px-4 py-1.5">
              Certifications
            </span>
          </div>
          <Heading size="h4" className="text-white leading-tight">
            Professional{" "}
            <span className="font-normal text-cyan-300">credentials</span>
          </Heading>
        </Reveal>

        <Reveal>
          <Marquee>
            {certifications.map((cert, idx) => (
              <CertCard key={idx} {...cert} />
            ))}
          </Marquee>
        </Reveal>
      </Container>
    </section>
  );
}