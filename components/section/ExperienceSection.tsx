import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import Reveal from "@/components/ui/Reveal";
import Image from "next/image";
import { widget_gap } from "@/data/style-config";

type Experience = {
  subtitle: string;
  subtitleLink: string;
  title: string;
  period: string;
  location: string;
  icon: string;
  flag: string;
};

const industrialExperiences: Experience[] = [
  {
    subtitle: "TrueMile.AI",
    subtitleLink: "https://truemile.ai",
    title: "Founding Engineer",
    period: "Jul 2026 – Present",
    location: "San Francisco, USA",
    icon: "/company/truemile.svg",
    flag: "🇺🇸",
  },
  {
    subtitle: "University of Michigan",
    subtitleLink: "https://umdearborn.edu",
    title: "Summer Research Intern",
    period: "Jun 2025 – Aug 2025",
    location: "Michigan, USA",
    icon: "/company/umich.jpg",
    flag: "🇺🇸",
  },
  {
    subtitle: "University of Michigan",
    subtitleLink: "https://umdearborn.edu",
    title: "Graduate Research Assistant",
    period: "Sep 2024 – Jan 2025",
    location: "Michigan, USA",
    icon: "/company/umich.jpg",
    flag: "🇺🇸",
  },
  {
    subtitle: "Makro Pro",
    subtitleLink: "https://makro.pro",
    title: "Senior Software Engineer",
    period: "Jan 2023 – Aug 2024",
    location: "Bangkok, Thailand",
    icon: "/company/makro.png",
    flag: "🇹🇭",
  },
  {
    subtitle: "Katal Technologies",
    subtitleLink: "https://katal.pk",
    title: "Founder & CTO",
    period: "Feb 2024 – Aug 2024",
    location: "Lahore, Pakistan",
    icon: "/company/katal.png",
    flag: "🇵🇰",
  },
  {
    subtitle: "Retailo Technologies",
    subtitleLink: "https://www.retailo.co",
    title: "Software Engineer II",
    period: "Apr 2022 – Aug 2023",
    location: "MENA Region",
    icon: "/company/retailo.png",
    flag: "🇦🇪",
  },
  {
    subtitle: "Hungry Epos",
    subtitleLink: "https://hungryepos.com/",
    title: "Software Engineer",
    period: "Nov 2021 – Apr 2022",
    location: "Lahore, Pakistan",
    icon: "/company/hungry-epos.jpg",
    flag: "🇵🇰",
  },
  {
    subtitle: "Rex Technologies",
    subtitleLink: "https://rextech.pk/",
    title: "Software Engineer",
    period: "Oct 2018 – Jul 2021",
    location: "Lahore, Pakistan",
    icon: "/company/rex.jpg",
    flag: "🇵🇰",
  },
];

const academicExperiences: Experience[] = [
  {
    subtitle: "University of Punjab",
    subtitleLink: "https://www.pu.edu.pk",
    title: "Instructor – Web Dev",
    period: "Mar 2022 – Aug 2022",
    location: "Lahore, Pakistan",
    icon: "/university/uop.png",
    flag: "🇵🇰",
  },
  {
    subtitle: "Corvit Systems",
    subtitleLink: "https://corvit.com",
    title: "Instructor – SDE",
    period: "Jun 2023 – Dec 2023",
    location: "Lahore, Pakistan",
    icon: "/company/corvit.webp",
    flag: "🇵🇰",
  },
];

function Card({ exp, align }: { exp: Experience; align: "left" | "right" }) {
  return (
    <a
      href={exp.subtitleLink}
      target="_blank"
      rel="noopener noreferrer"
      className={[
        "group flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-5",
        "backdrop-blur-sm transition-all duration-300",
        "hover:border-white/25 hover:bg-white/10",
        align === "right" ? "items-end text-right" : "items-start text-left",
      ].join(" ")}
    >
      {/* Logo + company row */}
      <div
        className={`flex items-center gap-3 ${
          align === "right" ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-white/10">
          <Image src={exp.icon} alt={exp.subtitle} fill className="object-cover" />
        </div>
        <div>
          <p className="text-base font-semibold leading-tight text-white/90">
            {exp.subtitle}
          </p>
          <p className="mt-0.5 text-sm text-white/45">
            {exp.flag} {exp.location}
          </p>
        </div>
      </div>

      {/* Role title */}
      <p className="text-lg font-bold leading-snug text-white group-hover:text-white/90">
        {exp.title}
      </p>

      {/* Period badge */}
      <span className="inline-block rounded-md border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/50">
        {exp.period}
      </span>
    </a>
  );
}

function TimelineEntry({ exp, index }: { exp: Experience; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <>
      {/* ── Mobile: spine left, card right ── */}
      <div className="flex items-start gap-5 md:hidden">
        <div className="flex flex-col items-center self-stretch">
          <div className="relative z-10 mt-5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-white/20 bg-white/10 ring-4 ring-white/5">
            <div className="h-2.5 w-2.5 rounded-full bg-white/70" />
          </div>
          <div className="mt-2 flex-1 w-px bg-gradient-to-b from-white/20 to-transparent" />
        </div>
        <div className="flex-1 pb-6">
          <Card exp={exp} align="left" />
        </div>
      </div>

      {/* ── Desktop: alternating left / right ── */}
      <div className="hidden md:grid md:grid-cols-[1fr_48px_1fr] md:items-start md:gap-x-8">
        <div className="pb-8">
          {isEven && <Card exp={exp} align="right" />}
        </div>

        {/* Spine dot */}
        <div className="flex flex-col items-center self-stretch">
          <div className="relative z-10 mt-5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-white/20 bg-white/10 ring-4 ring-white/5">
            <div className="h-2.5 w-2.5 rounded-full bg-white/70" />
          </div>
          <div className="mt-2 flex-1 w-px bg-gradient-to-b from-white/20 to-transparent" />
        </div>

        <div className="pb-8">
          {!isEven && <Card exp={exp} align="left" />}
        </div>
      </div>
    </>
  );
}

function SectionDivider({
  label,
  description,
}: {
  label: string;
  description: string;
}) {
  return (
    <div className="relative flex flex-col items-center py-8">
      {/* On mobile, align with card column (offset past spine) */}
      <span className="relative z-10 rounded-full border border-white/20 bg-white/10 px-5 py-1.5 text-sm font-semibold uppercase tracking-widest text-white/70 backdrop-blur-sm">
        {label}
      </span>
      <p className="mt-2 max-w-sm text-center text-sm text-white/40">
        {description}
      </p>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience">
      <Container className={`flex flex-col ${widget_gap}`}>
        <Reveal className="text-center">
                  <div className="inline-flex items-center justify-center mb-4">
                    <span className="inline-block rounded-full bg-cyan-500/15 border border-cyan-300/30 text-cyan-300 text-xs font-semibold tracking-widest uppercase px-4 py-1.5">
                                    Experiences

                    </span>
                  </div>
                  <Heading size="h4" className="text-white leading-tight">
                    Where I{" "}
                    <span className="font-normal text-cyan-300">worked</span>
                  </Heading>
          {/* Timeline */}
          <div className="relative">
            {/* Continuous spine — desktop (centred) */}
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 md:block"
              aria-hidden="true"
            >
              <div className="h-full w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
            </div>

            {/* Continuous spine — mobile (left edge, 10px in) */}
            <div
              className="pointer-events-none absolute inset-y-0 left-[10px] md:hidden"
              aria-hidden="true"
            >
              <div className="h-full w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
            </div>

            {/* Industry */}
            <SectionDivider
              label="Industry"
              description="Full-time engineering roles delivering production systems at scale."
            />
            <div className="flex flex-col">
              {industrialExperiences.map((exp, idx) => (
                <TimelineEntry key={`ind-${idx}`} exp={exp} index={idx} />
              ))}
            </div>

            {/* Academic */}
            <SectionDivider
              label="Academic"
              description="Teaching and research positions focused on applied software skills."
            />
            <div className="flex flex-col">
              {academicExperiences.map((exp, idx) => (
                <TimelineEntry key={`acad-${idx}`} exp={exp} index={idx} />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}