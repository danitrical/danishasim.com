"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import { GlassCardConfigured } from "../ui/ProjectSliderItem";
import { Projects } from "@/data/projects";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { PROJECT_CATEGORIES } from "@/constants/PROJECTS";

const CATEGORY_ORDER = [PROJECT_CATEGORIES.ALL, PROJECT_CATEGORIES.WEB, PROJECT_CATEGORIES.MOBILE, PROJECT_CATEGORIES.AI_ML, PROJECT_CATEGORIES.E_COMMERCE, PROJECT_CATEGORIES.SECURITY];

const FINAL_PROJECT_CATEGORIES = (() => {
  const categorySet = new Set<PROJECT_CATEGORIES>();
  Projects.forEach((project) => {
    project.categories.forEach((category: PROJECT_CATEGORIES) => categorySet.add(category));
  });

  const ordered = CATEGORY_ORDER.filter((category) => categorySet.has(category));
  const extras = Array.from(categorySet).filter(
    (category: PROJECT_CATEGORIES) => !CATEGORY_ORDER.includes(category)
  );

  return [PROJECT_CATEGORIES.ALL, ...ordered, ...extras];
})();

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
  const [activeCategory, setActiveCategory] = useState(PROJECT_CATEGORIES.ALL);
  const visibleProjects = typeof limit === "number" ? Projects.slice(0, limit) : Projects;
  const filteredProjects =
    activeCategory === PROJECT_CATEGORIES.ALL
      ? visibleProjects
      : visibleProjects.filter((project) => project.categories.includes(activeCategory));
  const shouldShowMore =
    showMoreButton && typeof limit === "number" && Projects.length > limit;
  const gridClasses =
    layout === "full"
      ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
      : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section>
      <Container>
        {!page ? (
          <Reveal>
            <Heading size="h3" className="text-white mb-10  text-center">
              Projects
            </Heading>
          </Reveal>
        ) : null}

        {page ? (
          <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
            {FINAL_PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "px-4 py-2 rounded-full border text-lg font-medium transition backdrop-blur-md",
                    isActive
                      ? "bg-white/25 border-white/60 text-white shadow-[0_0_20px_rgba(255,255,255,0.18)]"
                      : "bg-white/10 border-white/20 text-gray-200 hover:bg-white/20"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        ) : null}

        {filteredProjects.length ? (
          <div className={gridClasses}>
            {filteredProjects.map((slide) => (
              <GlassCardConfigured
                key={slide.title}
                image={slide.image}
                title={slide.title}
                desc={slide.desc}
                categories={slide.categories}
                link={slide.link}
                bullets={slide.bullets}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <Text size="lg" color="muted">
              No projects found for {activeCategory}.
            </Text>
          </div>
        )}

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

        {page ? (
          <Reveal>
            <Heading size="h5" className="text-white mt-10 text-center">
              Danish is still working to add all the projects here. Stay tuned! 😉
            </Heading>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
