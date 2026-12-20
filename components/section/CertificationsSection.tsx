import Section from "@/components/layout/Section";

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

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => (
          <li key={cert.title}>
            <a href={cert.link} target="_blank" rel="noopener noreferrer" className="group block">
              <span className="font-semibold group-hover:underline">{cert.title} ↗</span>
              <span className="block text-sm text-white/55">{cert.issuer}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
