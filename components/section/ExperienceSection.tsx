import Image from "next/image";
import Section from "@/components/layout/Section";

type Experience = {
  subtitle: string;
  subtitleLink: string;
  title: string;
  period: string;
  location: string;
  icon: string;
  flag: string;
  highlight?: string;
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
    highlight:
      "Built a RAG-based vulnerability intelligence portal: NVD data pipelines, ChromaDB embeddings, a FastAPI backend and a React frontend.",
  },
  {
    subtitle: "Makro Pro",
    subtitleLink: "https://makro.pro",
    title: "Senior Software Engineer",
    period: "Jan 2023 – Aug 2024",
    location: "Bangkok, Thailand",
    icon: "/company/makro.png",
    flag: "🇹🇭",
    highlight:
      "Replaced batch workflows with event-driven services on Kafka, NestJS and GraphQL, and cut product API response time by 50%.",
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
    highlight:
      "Built an in-house warehouse system that replaced Odoo and saved about $40K a month, and owned the RetailoGo agent app.",
  },
  {
    subtitle: "Hungry Epos",
    subtitleLink: "https://hungryepos.com/",
    title: "Software Engineer",
    period: "Nov 2021 – Apr 2022",
    location: "Lahore, Pakistan",
    icon: "/company/hungry-epos.jpg",
    flag: "🇵🇰",
    highlight:
      "Built merchant onboarding and API-driven e-commerce interfaces in Angular and NgRx.",
  },
  {
    subtitle: "Rex Technologies",
    subtitleLink: "https://rextech.pk/",
    title: "Software Engineer",
    period: "Oct 2018 – Jul 2021",
    location: "Lahore, Pakistan",
    icon: "/company/rex.jpg",
    flag: "🇵🇰",
    highlight:
      "Led WordPress and Angular website projects and ran inventory data operations for point-of-sale and e-commerce systems.",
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
    highlight:
      "Designed and taught a 26-week, live-coding course in Python and full-stack web development.",
  },
  {
    subtitle: "Corvit Systems",
    subtitleLink: "https://corvit.com",
    title: "Instructor – SDE",
    period: "Jun 2023 – Dec 2023",
    location: "Lahore, Pakistan",
    icon: "/company/corvit.webp",
    flag: "🇵🇰",
    highlight:
      "Designed and taught a 26-week, live-coding course in JavaScript, React and Node.js.",
  },
];

function Row({ exp }: { exp: Experience }) {
  const current = exp.period.endsWith("Present");
  return (
    <li className="grid gap-2 border-b border-white/10 py-7 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <p className={`text-sm ${current ? "text-accent" : "text-white/55"}`}>{exp.period}</p>
      <div className="flex items-start gap-4">
        <Image src={exp.icon} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-lg object-cover" />
        <div>
          <h3 className="text-xl font-semibold leading-snug">{exp.title}</h3>
          <p className="text-white/60">
            <a href={exp.subtitleLink} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              {exp.subtitle}
            </a>
            {" · "}
            {exp.location}
          </p>
          {exp.highlight && <p className="mt-3 max-w-2xl leading-relaxed text-white/70">{exp.highlight}</p>}
        </div>
      </div>
    </li>
  );
}

export default function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ul>
        {industrialExperiences.map((exp) => (
          <Row key={`${exp.subtitle}-${exp.period}`} exp={exp} />
        ))}
      </ul>
      <h3 className="mt-12 text-sm font-semibold uppercase tracking-widest text-white/55">Teaching</h3>
      <ul>
        {academicExperiences.map((exp) => (
          <Row key={`${exp.subtitle}-${exp.period}`} exp={exp} />
        ))}
      </ul>
    </Section>
  );
}
