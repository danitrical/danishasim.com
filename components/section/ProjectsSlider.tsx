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
import { widget_gap } from "@/data/style-config";

const CATEGORY_ORDER = [
  PROJECT_CATEGORIES.ALL,
  PROJECT_CATEGORIES.WEB,
  PROJECT_CATEGORIES.MOBILE,
  PROJECT_CATEGORIES.AI_ML,
  PROJECT_CATEGORIES.E_COMMERCE,
  PROJECT_CATEGORIES.SECURITY,
];

const FINAL_PROJECT_CATEGORIES = (() => {
  const categorySet = new Set<PROJECT_CATEGORIES>();
  Projects.forEach((project) => {
    project.categories.forEach((category: PROJECT_CATEGORIES) =>
      categorySet.add(category)
    );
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

  const visibleProjects =
    typeof limit === "number" ? Projects.slice(0, limit) : Projects;

  const filteredProjects =
    activeCategory === PROJECT_CATEGORIES.ALL
      ? visibleProjects
      : visibleProjects.filter((project) =>
          project.categories.includes(activeCategory)
        );

  const shouldShowMore =
    showMoreButton && typeof limit === "number" && Projects.length > limit;

  const gridClasses =
    layout === "full"
      ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
      : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="projects">
      <Container className={`flex flex-col ${widget_gap}`}>
        {/* Section header — shown on both homepage and page */}
        <Reveal className="text-center">
          <div className="inline-flex items-center justify-center mb-4">
            <span className="inline-block rounded-full bg-cyan-500/15 border border-cyan-300/30 text-cyan-300 text-xs font-semibold tracking-widest uppercase px-4 py-1.5">
              Projects
            </span>
          </div>
          {!page && (
            <Heading size="h4" className="text-white leading-tight">
              Things I&apos;ve{" "}
              <span className="font-normal text-cyan-300">built</span>
            </Heading>
          )}
          {page && (
            <>
              <Heading size="h2" className="text-white leading-tight">
                Things I&apos;ve{" "}
                <span className="font-normal text-cyan-300">built</span>
              </Heading>
              <Text color="muted" className="mt-3 max-w-md mx-auto">
                A collection of projects across web, mobile, AI, and more.
              </Text>
            </>
          )}
        </Reveal>

        {/* Category filter tabs */}
        {page && (
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {FINAL_PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300 backdrop-blur-md",
                      isActive
                        ? "bg-cyan-500/20 border-cyan-400/40 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                        : "bg-white/10 border-white/15 text-gray-300 hover:bg-white/20 hover:text-white"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        )}

        {/* Project grid */}
        {filteredProjects.length ? (
          <Reveal>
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
          </Reveal>
        ) : (
          <div className="py-12 text-center">
            <Text size="lg" color="muted">
              No projects found for {activeCategory}.
            </Text>
          </div>
        )}

        {/* More projects CTA */}
        {shouldShowMore && (
          <div className="flex justify-center">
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
        )}

        {/* Page footer note */}
        {page && (
          <Reveal className="text-center">
            <Text color="muted" className="text-sm">
              Still adding projects — stay tuned! 😉
            </Text>
          </Reveal>
        )}
      </Container>
    </section>
  );
}