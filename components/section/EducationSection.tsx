import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import { widget_gap } from "@/data/style-config";
import Reveal from "@/components/ui/Reveal";
import Image from "next/image";

const education = [
  {
    title: "M.Engg Cloud Engineering",
    subtitle: "University of Maryland, College Park",
    subtitleLink: "https://umd.edu",
    period: "2024 – 2026",
    location: "Maryland, USA",
    icon: "/university/umd.png",
    flag: "🇺🇸",
    accent: "#22d3ee",
    status: "Current",
  },
  {
    title: "BSc Electrical Engineering",
    subtitle: "University of the Punjab",
    subtitleLink: "https://www.pu.edu.pk",
    period: "2017 – 2021",
    location: "Lahore, Pakistan",
    icon: "/university/uop.png",
    flag: "🇵🇰",
    accent: "#a78bfa",
    status: "Completed",
  },
];

export default function EducationSection() {
  return (
    <section id="education">
      <Container className={`flex flex-col ${widget_gap}`}>
        <Reveal className="text-center">
          <div className="inline-flex items-center justify-center mb-4">
            <span className="inline-block rounded-full bg-cyan-500/15 border border-cyan-300/30 text-cyan-300 text-xs font-semibold tracking-widest uppercase px-4 py-1.5">
              Education
            </span>
          </div>
          <Heading size="h4" className="text-white leading-tight">
            Where I{" "}
            <span className="font-normal text-cyan-300">studied</span>
          </Heading>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-white/10 p-6 sm:p-7 overflow-hidden group"
                style={{
                  background: `radial-gradient(ellipse at top left, ${edu.accent}0d 0%, transparent 60%), rgba(255,255,255,0.03)`,
                }}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-6 right-6 h-px rounded-full"
                  style={{
                    background: `linear-gradient(to right, transparent, ${edu.accent}80, transparent)`,
                  }}
                />

                {/* Status badge + period */}
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full border"
                    style={{
                      color: edu.accent,
                      borderColor: `${edu.accent}40`,
                      background: `${edu.accent}15`,
                    }}
                  >
                    {edu.status}
                  </span>
                  <span className="text-xs text-gray-500 font-medium tabular-nums">
                    {edu.period}
                  </span>
                </div>

                {/* University logo + info */}
                <div className="flex items-start gap-4">
                  <div
                    className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    <Image
                      src={edu.icon}
                      alt={edu.subtitle}
                      width={48}
                      height={48}
                      className="object-contain w-10 h-10"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-white font-semibold text-base sm:text-lg leading-snug mb-1">
                      {edu.title}
                    </h3>
                    <a
                      href={edu.subtitleLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium transition-colors duration-200"
                      style={{ color: edu.accent }}
                    >
                      {edu.subtitle}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 mt-5 pt-4 border-t border-white/[0.07]">
                  <span className="text-base leading-none" aria-hidden>
                    {edu.flag}
                  </span>
                  <span className="text-xs text-gray-500">{edu.location}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}