import Container from "@/components/layout/Container";
import ExperienceEducation from "../section/ExperienceEducation";
import ProjectsSlider from "../section/ProjectsSlider";
import SkillsSection from "../section/SkillsSection";
import Certifications from "../section/CertificationsSection";
import AboutSection from "../section/AboutSection";
import HeroIntro from "@/components/ui/HeroIntro";
import { section_gap } from "@/data/style-config";

export default function Hero() {
  return (
    <>
      <section className="min-h-screen flex items-center gap-3">
        <Container className={`mt-8 flex flex-col ${section_gap}`}>
          <HeroIntro />
          <AboutSection />
          <ExperienceEducation />
          <SkillsSection />
          <ProjectsSlider limit={3} />
          <Certifications />
        </Container>
      </section>
    </>
  );
}
