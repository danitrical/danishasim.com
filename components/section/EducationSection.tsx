import Container from "@/components/layout/Container";
import TimelineCard from "@/components/ui/TimelineCard";
import Heading from "@/components/ui/Heading";
import { widget_gap } from "@/data/style-config";
import Reveal from "@/components/ui/Reveal";

const education = [
  {
    title: "M.Engg Cloud Engineering",
    subtitle: "University of Maryland, College Park",
    subtitleLink: "https://umd.edu",
    period: "2024 – 2026",
    location: "Maryland, USA",
    icon: "/university/umd.png",
    flag: "🇺🇸",
  },
  {
    title: "BSc Electrical Engineering",
    subtitle: "University of the Punjab",
    subtitleLink: "https://www.pu.edu.pk",
    period: "2017 – 2021",
    location: "Lahore, Pakistan",
    icon: "/university/uop.png",
    flag: "🇵🇰",
  },
];

export default function EducationSection() {
  return (
    <section id="education">
      <Container className={`flex flex-col ${widget_gap}`}>
        <Reveal>
          <Heading size="h3" className="text-white text-center mb-5">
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
