import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import SocialLinks from "@/components/ui/SocialLinks";
import GreetingRotator from "@/components/ui/GreetingRotator";
import HireMeButton from "@/components/ui/HireMeButton";
import DownloadResumeButton from "@/components/ui/DownloadResume";
import Image from "next/image";
import { social } from "@/data/social";



export default function HeroIntro() {
  return (
    <Container className="text-center max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl mx-auto">
      <GreetingRotator className="mb-4" />
      <Image
        src="/danish-1.webp"
        alt="Danish Asim"
        width={300}
        height={300}
        className="mx-auto shadow-lg rounded-b-3xl"
      />
      <Heading size="h1">Danish Asim</Heading>
      <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl wrap-break-words">
        Machine Learning - Software Engineer - DevOps - Future Millionaire
      </p>
      <section>
        <SocialLinks links={social} className="my-6 justify-center" />
      </section>
      <HireMeButton />
      <DownloadResumeButton className="mx-2" />
    </Container>
  );
}
