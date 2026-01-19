import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Marquee from "@/components/ui/Marquee";
import CertificationBadge from "@/components/ui/CertificationBadge";
import { widget_gap } from "@/data/style-config";
import Reveal from "@/components/ui/Reveal";

const badges = [
  {
    title: "AWS Cloud Practitioner",
    link: "",
    image: "/creds/badges/cloud_practitioner.png",
  },
  {
    title: "AWS - Introduction to Generative AI",
    link: "",
    image: "/creds/badges/aws-intro-gen-ai.png",
  },
  {
    title: "Azure AI Fundamentals",
    link: "",
    image: "/creds/badges/azure-ai-fundamentals.png",
  },
  
];

const certifications = [
  {
    title: "Hacker Rank - Problem Solving (Basic)",
    link: "",
    image: "/creds/certificates/problem-solving.png",
  },
  {
    title: "Hacker Rank - SQL",
    link: "",
    image: "/creds/certificates/sql.png",
  },
  {
    title: "Hacker Rank - JavaScript (Basic)",
    link: "",
    image: "/creds/certificates/javascript.png",
  },
]

export default function Certifications() {
  return (
    <section>
      <Container className={`flex flex-col  ${widget_gap}`}>
        <Reveal>
          <Heading size="h2" className="text-white">
            Certifications
          </Heading>

          <Marquee>
            {badges.map((cert, idx) => (
              <CertificationBadge key={idx} {...cert} />
            ))}
          </Marquee>
        </Reveal>
        {/* <Marquee>
          {certifications.map((cert, idx) => (
            <CertificationBadge key={idx} {...cert} />
          ))}
        </Marquee> */}
        
      </Container>
    </section>
  );
}
