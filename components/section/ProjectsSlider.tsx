"use client";

import { useState } from "react";
import Section from "@/components/layout/Section";
import { ProjectCard } from "../ui/ProjectSliderItem";
import { Projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { PROJECT_CATEGORIES } from "@/constants/PROJECTS";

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
  categorySet.add(PROJECT_CATEGORIES.ALL);
  const ordered = CATEGORY_ORDER.filter((category) => categorySet.has(category));
  const extras = Array.from(categorySet).filter(
    (category: PROJECT_CATEGORIES) => !CATEGORY_ORDER.includes(category)
  );
  return [...ordered, ...extras];
})();

export default function ProjectsSection({ page = false }: { page?: boolean }) {
  const [activeCategory, setActiveCategory] = useState(PROJECT_CATEGORIES.ALL);

  const projects = !page
    ? Projects.filter((project) => project.featured)
    : activeCategory === PROJECT_CATEGORIES.ALL
      ? Projects
      : Projects.filter((project) => project.categories.includes(activeCategory));

  return (
    <Section
      id="projects"
      title={page ? "Projects" : "Selected projects"}
      as={page ? "h1" : "h2"}
      more={page ? undefined : { href: "/projects", label: `All ${Projects.length} projects` }}
    >
      {page && (
        <div className="mb-8 flex flex-wrap gap-2">
          {FINAL_PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm",
                activeCategory === category
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-white/70 hover:border-white"
              )}
            >
              {category.replace(/^\S+ /, "")}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Section>
  );
}
