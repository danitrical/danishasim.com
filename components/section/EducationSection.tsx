import Section from "@/components/layout/Section";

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
    <Section id="education" title="Education">
      <ul className="space-y-6">
        {education.map((edu) => (
          <li key={edu.title} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <p className="text-sm text-white/55">{edu.period}</p>
            <div>
              <h3 className="font-semibold">{edu.title}</h3>
              <a href={edu.subtitleLink} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">
                {edu.subtitle}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
