import Container from "@/components/layout/Container";
import TimelineCard from "@/components/ui/TimelineCard";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import { widget_gap } from "@/data/style-config";
import Reveal from "@/components/ui/Reveal";

const industrialExperiences = [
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

const academicExperiences = [
  {
    subtitle: "University of Punjab",
    subtitleLink: "https://www.pu.edu.pk",
    title: "Instructor - Web Dev",
    period: "Mar 2022 – Aug 2022",
    location: "Lahore, Pakistan",
    icon: "/university/uop.png",
    flag: "🇵🇰",
  },
  {
    subtitle: "Corvit Systems",
    subtitleLink: "https://corvit.com",
    title: "Instructor - SDE",
    period: "Jun 2023 – Dec 2023",
    location: "Lahore, Pakistan",
    icon: "/company/corvit.webp",
    flag: "🇵🇰",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience">
      <Container className={`flex flex-col ${widget_gap}`}>
        <Reveal>
          <Heading size="h3" className="text-white  text-center">
            Experiences
          </Heading>
          <Text size="base" color="muted" className="mt-2 text-center">
            Roles spanning industry products and academic instruction.
          </Text>
          <Heading size="h4" className="text-white my-2 text-center">
            Industrial
          </Heading>
          <Text size="base" color="muted" className="mb-4 text-center">
            Full-time engineering roles delivering production systems at scale.
          </Text>
          <div className="grid grid-cols-1 md:grid-cols-1 sm:grid-cols-1 gap-6">
            {industrialExperiences.map((exp, idx) => (
              <TimelineCard key={idx} {...exp} />
            ))}
          </div>
          <Heading size="h4" className="text-white my-2 text-center">
            Academic
          </Heading>
          <Text size="base" color="muted" className="mb-4 text-center">
            Teaching and research positions focused on applied software skills.
          </Text>
          <div className="grid grid-cols-1 md:grid-cols-1 sm:grid-cols-1 gap-6">
            {academicExperiences.map((exp, idx) => (
              <TimelineCard key={idx} {...exp} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
