import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Marquee from "@/components/ui/Marquee";
import CertificationBadge from "@/components/ui/CertificationBadge";
import { widget_gap } from "@/data/style-config";
import Reveal from "@/components/ui/Reveal";

const certifications = [
  {
    title: "AWS Solutions Architect - Associate",
    link: "https://www.credly.com/earner/earned/badge/ac66b2f5-9eac-4441-aa05-c632e7b47f9b",
    image: "/creds/badges/aws-certified-solutions-architect-associate.png",
  },
  {
    title: "AWS Cloud Practitioner",
    link: "https://www.credly.com/badges/7a10b381-8f5c-4119-81c8-fe6f82eb4388/linked_in_profile",
    image: "/creds/badges/cloud_practitioner.png",
  },
  {
    title: "AWS - Introduction to Generative AI",
    link: "https://www.credly.com/badges/371ce3b5-dc57-4410-b009-86ce6486d3f4/linked_in_profile",
    image: "/creds/badges/aws-intro-gen-ai.png",
  },
  {
    title: "Azure AI Fundamentals",
    link: "https://www.credly.com/badges/4b80ced8-098e-4140-a0d9-c1afdd096648",
    image: "/creds/badges/azure-ai-fundamentals.png",
  },
  // {
  //   title: "Scrimba - Learn Typescript",
  //   link: "https://www.coursera.org/account/accomplishments/verify/S38E932XW7QH",
  //   image: "/icons/typescript.svg",
  // },
  // {
  //   title: "JavaScript (Basic) Certificate",
  //   link: "https://www.hackerrank.com/certificates/dd9e41c30ab6",
  //   image: "/icons/javascript.svg",
  // },
  // {
  //   title: "Problem Solving (Basic) Certificate",
  //   link: "https://www.hackerrank.com/certificates/ccbab8d02d82",
  //   image: "/creds/hackerrank.jpeg",
  // },
  // {
  //   title: "SQL (Basic) Certificate",
  //   link: "https://www.hackerrank.com/certificates/5d54b809aef9",
  //   image: "/icons/mysql.svg",
  // },
  // {
  //   title: "AI Python for Beginners",
  //   link: "https://www.coursera.org/account/accomplishments/verify/8QI89HABBF38",
  //   image: "/icons/python.svg",
  // },
];


export default function Certifications() {
  return (
    <section>
      <Container className={`flex flex-col  ${widget_gap}`}>
        <Reveal>
          <Heading size="h3" className="text-white mb-5 text-center">
            Professional Certifications
          </Heading>

          <Marquee>
            {certifications.map((cert, idx) => (
              <CertificationBadge key={idx} {...cert} />
            ))}
          </Marquee>
        </Reveal>
      </Container>
    </section>
  );
}
