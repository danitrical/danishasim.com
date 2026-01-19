import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import { GlassCardConfigured } from "../ui/ProjectSliderItem";
import { Projects } from "@/data/projects";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

interface ProjectsSectionProps {
  limit?: number;
  showMoreButton?: boolean;
  layout?: "default" | "full";
  page?: boolean;
}

export default function ProjectsSection({
  limit,
  showMoreButton = true,
  layout = "default",
  page = false,
}: ProjectsSectionProps) {
  const visibleProjects = typeof limit === "number" ? Projects.slice(0, limit) : Projects;
  const shouldShowMore =
    showMoreButton && typeof limit === "number" && Projects.length > limit;
  const gridClasses =
    layout === "full"
      ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
      : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section>
      <Container>
        <Reveal>
          {
            !page ? 
            <Heading size="h2" className="text-white mb-5">
            Projects
          </Heading> : null
          }
          <div className={gridClasses}>
            {visibleProjects.map((slide, index) => (
              <GlassCardConfigured
                key={index}
                image={slide.image}
                title={slide.title}
                desc={slide.desc}
                link={slide.link}
                bullets={slide.bullets}
              />
            ))}
          </div>

          {shouldShowMore ? (
            <div className="mt-8 flex justify-center">
              <Link
                href="/projects"
                className="
                  inline-flex items-center gap-2
                  px-5 py-3
                  rounded-full
                  bg-white/15 backdrop-blur-lg
                  border border-white/20
                  text-white font-medium
                  shadow-lg
                  hover:bg-white/25
                  hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]
                  transition-all duration-300
                "
              >
                More Projects
              </Link>
            </div>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
