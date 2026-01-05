import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import CustomSlider from "@/components/ui/CustomSlider";
import GlassCard from "@/components/ui/GlassCard";
import { GlassCardConfigured } from "../ui/ProjectSliderItem";
import { text } from "stream/consumers";


const projectSlides = [
    {
      image: "/projects/makro.png",
      title: "Makro Pro - Web App",
      desc: "Worked on supporting product service",
      link: [{link: "https://makro.pro", text: "Visit Site"}],
    },
    {
      image: "/projects/makro.png",
      title: "Makro Pro - Mobile App",
      desc: "Optimised the performance on low end devices",
      link: [{link: "https://play.google.com/store/apps/details?id=com.makromangoapp.production&hl=en_US", text: "Android"}, {link: "https://apps.apple.com/us/app/makro-pro/id1570380497", text: "iOS"}],
    }
  ];

export default function ProjectsSlider() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <Container>
        <Heading size="h2" className="text-white mb-8">
          Projects
        </Heading>

        <CustomSlider slides={projectSlides.map((slide, index) => <GlassCardConfigured key={index} image={slide.image} title={slide.title} desc={slide.desc} link={slide.link} />)} />
      </Container>
    </section>
  );
}
