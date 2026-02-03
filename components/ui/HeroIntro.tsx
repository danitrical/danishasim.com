import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import SocialLinks from "@/components/ui/SocialLinks";
import GreetingRotator from "@/components/ui/GreetingRotator";
import HireMeButton from "@/components/ui/HireMeButton";
import DownloadResumeButton from "@/components/ui/DownloadResume";
import Image from "next/image";
import { social } from "@/data/social";
import Text from "@/components/ui/Text";
import Reveal from "@/components/ui/Reveal";

export default function HeroIntro() {
  return (
    <Container className="flex flex-col items-center gap-2 md:flex-row md:items-center md:justify-between max-w-full sm:max-w-5xl mx-auto">
      <Reveal className="order-2 md:order-1 w-full text-center md:text-left">
          <GreetingRotator className="mb-4" />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-white/90">
            Building reliable systems for real products
          </div>
          <Heading size="h1" className="mt-3">
            Danish Asim
          </Heading>
          <Text
            color="muted"
            format="relaxed"
            className="mt-4 wrap-break-words max-w-xl mx-auto md:mx-0"
          >
            Machine Learning, Software Engineer, DevOps, and backend architecture
            for cloud-first products.
          </Text>

          <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <HireMeButton />
            <DownloadResumeButton />
          </div>

          <section className="mt-6">
            <SocialLinks links={social} className="justify-center md:justify-start" />
          </section>
      </Reveal>

      <Reveal
        className="order-1 md:order-2 mx-auto md:mx-0 w-full max-w-45 sm:max-w-57.5 md:max-w-70"
        delay={120}
      >
        <Image
          src="/danish-1.webp"
          alt="Danish Asim"
          width={375}
          height={375}
          className="w-full h-auto shadow-2xl rounded-4xl"
        />
      </Reveal>
    </Container>
  );
}
