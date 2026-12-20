import ExperienceSection from "../section/ExperienceSection";
import EducationSection from "../section/EducationSection";
import ProjectsSlider from "../section/ProjectsSlider";
import SkillsSection from "../section/SkillsSection";
import Certifications from "../section/CertificationsSection";
import TestimonialsSection from "../section/TestimonialsSection";
import ContactSection from "../section/ContactSection";
import HeroIntro from "@/components/ui/HeroIntro";
import { HOME_TESTIMONIAL_LIMIT } from "@/data/testimonials";

export default function Hero() {
  return (
    <main>
      <HeroIntro />
      <ExperienceSection />
      <ProjectsSlider />
      <TestimonialsSection limit={HOME_TESTIMONIAL_LIMIT} />
      <SkillsSection />
      <EducationSection />
      <Certifications />
      <ContactSection />
    </main>
  );
}
