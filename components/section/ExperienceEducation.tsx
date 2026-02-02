import Container from "@/components/layout/Container";
import TimelineCard from "@/components/ui/TimelineCard";
import Heading from "@/components/ui/Heading";
import { widget_gap } from "@/data/style-config";
import Reveal from "@/components/ui/Reveal";

const industrialExperiences = [
  {
    title: "University of Michigan",
    titleLink: "https://umdearborn.edu",
    subtitle: "Graduate Assistant",
    period: "Sep 2024 – Aug 2025",
    // description: "Assisted in digital programs and initiatives for the library, supporting research and content operations.",
    location: "Michigan, USA",
    icon: "/company/umich.jpg",
    flag: "🇺🇸",
  },
  {
    title: "Makro Pro",
    titleLink: "https://makro.pro",
    subtitle: "Senior Software Engineer",
    period: "Jan 2023 – Present",
    // description: "Developed scalable cloud applications and implemented security best practices across projects.",
    location: "Bangkok, Thailand",
    icon: "/company/makro.png",
    flag: "🇹🇭",
  },
  {
    title: "Retailo Technologies",
    titleLink: "https://www.retailo.co",
    subtitle: "Software Engineer II",
    period: "Apr 2022 – Aug 2023",
    // description: "Developed scalable cloud applications and implemented security best practices across projects.",
    location: "MENA Region",
    icon: "/company/retailo.png",
    flag: "🇦🇪",
  },
  {
    title: "Hungry Epos",
    titleLink: "https://hungryepos.com/",
    subtitle: "Frontend Developer (Angular/React)",
    period: "Nov 2021 – Apr 2022",
    // description: "Developed scalable cloud applications and implemented security best practices across projects.",
    location: "Lahore, Pakistan",
    icon: "/company/hungry-epos.jpg",
    flag: "🇵🇰",
  },
  {
    title: "Rex Technologies",
    titleLink: "https://rextech.pk/",
    subtitle: "All Rounder Developer - Part Time",
    period: "Oct 2018 – Jul 2021",
    // description: "Developed scalable cloud applications and implemented security best practices across projects.",
    location: "Lahore, Pakistan",
    icon: "/company/rex.jpg",
    flag: "🇵🇰",
  },
  
];
const academicExperiences = [
  {
    title: "University of Punjab",
    titleLink: "https://www.pu.edu.pk",
    subtitle: "Course Instructor - Web And Mobile App Development",
    period: "Mar 2022 – Aug 2022",
    // description: "Assisted in digital programs and initiatives for the library, supporting research and content operations.",
    location: "Lahore, Pakistan",
    icon: "/university/uop.png",
    flag: "🇵🇰",
  },
  {
    title: "Corvit Systems",
    titleLink: "https://corvit.com",
    subtitle: "Course Instructor - Software Development",
    period: "Jun 2023 – Dec 2023",
    // description: "Developed scalable cloud applications and implemented security best practices across projects.",
    location: "Lahore, Pakistan",
    icon: "/company/corvit.webp",
    flag: "🇵🇰",
  },
];

const education = [
  {
    title: "M.Engg Cloud Engineering",
    subtitle: "University of Maryland, College Park",
    subtitleLink: "https://umd.edu",
    period: "2024 – 2026",
    // description: "Focused on AI-based projects and cloud computing applications.",
    location: "Maryland, USA",
    icon: "/university/umd.png",
    flag: "🇺🇸",
  },
  {
    title: "BSc Electrical Engineering",
    subtitle: "University of the Punjab",
    subtitleLink: "https://www.pu.edu.pk",
    period: "2017 – 2021",
    // description: "Focused on AI-based projects and cloud computing applications.",
    location: "Lahore, Pakistan",
    icon: "/university/uop.png",
    flag: "🇵🇰",
  },
];

export default function ExperienceEducation() {
  return (
    <section id="experience">
      <Container className={`flex flex-col  ${widget_gap}`}>
        <Reveal>
          <Heading size="h2" className="text-white">
            Experiences
          </Heading>
          <Heading size="h4" className="text-white my-2">
            Industrial
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 sm:grid-cols-1 gap-6">
            {industrialExperiences.map((exp, idx) => (
              <TimelineCard key={idx} {...exp} />
            ))}
          </div>
          <Heading size="h4" className="text-white my-2">
            Academic
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 sm:grid-cols-1 gap-6">
            {academicExperiences.map((exp, idx) => (
              <TimelineCard key={idx} {...exp} />
            ))}
          </div>

          <Heading size="h2" className="text-white my-5">
            Education
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, idx) => (
              <TimelineCard key={idx} {...edu} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
