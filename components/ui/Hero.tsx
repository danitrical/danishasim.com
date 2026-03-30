import Container from "@/components/layout/Container";
import ExperienceSection from "../section/ExperienceSection";
import EducationSection from "../section/EducationSection";
import ProjectsSlider from "../section/ProjectsSlider";
import SkillsSection from "../section/SkillsSection";
import Certifications from "../section/CertificationsSection";
import TestimonialsSection from "../section/TestimonialsSection";
import AboutSection from "../section/AboutSection";
import ContactSection from "../section/ContactSection";
import HeroIntro from "@/components/ui/HeroIntro";
import { section_gap } from "@/data/style-config";
import SectionStack from "@/components/layout/SectionStack";
import { HOME_TESTIMONIAL_LIMIT } from "@/data/testimonials";

export default function Hero() {
  return (
    <>
      <section className="min-h-screen flex items-center gap-3">
        <Container className={`mt-8 flex flex-col ${section_gap}`}>
          <HeroIntro />
          <SectionStack>
            {/* <AboutSection /> */}
            <Certifications />
            <ExperienceSection />
            <EducationSection />
            <SkillsSection />
            <ProjectsSlider limit={3} />
            <TestimonialsSection
              limit={HOME_TESTIMONIAL_LIMIT}
              showMoreButton
              layout="marquee"
            />
            <ContactSection />
          </SectionStack>
        </Container>
      </section>
    </>
  );
}
