import Image from "next/image";
import Container from "@/components/layout/Container";
import DownloadResumeButton from "@/components/ui/DownloadResume";
import SocialLinks from "@/components/ui/SocialLinks";

const affiliations = [
  { name: "Y Combinator", logo: "/icons/ycombinator.svg" },
  { name: "University of Maryland", logo: "/university/umd.png" },
  { name: "University of Michigan", logo: "/company/umich.jpg" },
];

const stats = [
  { value: "4+", label: "Years experience" },
  { value: "5M+", label: "Users served" },
  { value: "40%", label: "Revenue growth" },
  { value: "80%", label: "Faster detection" },
];

export default function HeroIntro() {
  return (
    <section className="pt-14 pb-6 sm:pt-24">
      <Container>
        <div className="flex items-center gap-4">
          <Image src="/danish-headshot.webp" alt="Danish Asim" width={112} height={112} priority className="h-20 w-20 rounded-full object-cover sm:h-28 sm:w-28" />
          <div>
            <p className="font-semibold">Danish Asim</p>
            <p className="text-sm text-white/60">Software Engineer · Available for opportunities</p>
            <ul className="mt-2 flex gap-2">
              {affiliations.map(({ name, logo }) => (
                <li key={name}>
                  <Image src={logo} alt={name} title={name} width={24} height={24} className="h-6 w-6 rounded object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h1 className="mt-10 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
          I build full-stack AI products, from agents to the cloud that runs them.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
          This is my portfolio: where I&apos;ve worked, what I&apos;ve shipped and how to
          hire me. 4+ years across e-commerce, logistics and cybersecurity.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#experience" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-white/85">
            See my experience
          </a>
          <a href="#projects" className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold hover:border-white">
            See my projects
          </a>
          <DownloadResumeButton />
        </div>
        <SocialLinks className="mt-6" />

        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-white/55">{label}</dt>
              <dd className="text-3xl font-semibold tracking-tight">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
