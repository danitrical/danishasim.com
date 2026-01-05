import Container from "@/components/layout/Container";
import GlassCard from "@/components/ui/GlassCard";
import Heading from "@/components/ui/Heading";
import SocialLinks from "@/components/ui/SocialLinks";
import ExperienceEducation from "../section/ExperienceEducation";
import ProjectsSlider from "../section/ProjectsSlider";
import GreetingRotator from "./GreetingRotator";
import SkillsSection from "../section/SkillsSection";

const social = [
  { name: "GitHub", url: "https://github.com/danitrical", icon: "/icons/github.svg" },
  { name: "LinkedIn", url: "https://linkedin.com/in/danish-asim/", icon: "/icons/linkedin.svg" },
  { name: "Twitter", url: "https://twitter.com/danitrical", icon: "/icons/twitter.svg" },
  { name: "Instagram", url: "https://instagram.com/danitrical", icon: "/icons/instagram.svg" },
  { name: "Behance", url: "https://behance.net/danitrical", icon: "/icons/behance.svg" },
  { name: "Snapchat", url: "https://snapchat.com/add/danitrical", icon: "/icons/snapchat.svg" },
];

const renderSocialLinks = () => {
  return <section>
    <SocialLinks links={social} className="my-6 justify-center" />
  </section>;
};

export default function Hero() {
  return (
    <>
      <section className="min-h-screen flex items-center">
        <Container className="mt-8">
          <Container className="text-center max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl mx-auto">
            <GreetingRotator className="mb-4" />
            <Heading size="h1">
              Danish Asim
            </Heading>
            <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl wrap-break-words">
              Software Engineer • AI • Cloud • Future Millionaire
            </p>
            {renderSocialLinks()}
          </Container>
          <ExperienceEducation />
          <SkillsSection />
          <ProjectsSlider />
        </Container>
      </section>
    </>
  );
}
